"use client";

import { useEffect, useMemo, useState } from "react";
import { useUI } from "../layout/UIContext";
import { VideoCard } from "./VideoCard";
import { Clock, ThumbsUp, Trash2, Library } from "lucide-react";
import { EpornerVideo } from "../../types/eporner";

const MAX_LIBRARY_ITEMS = 50;

function formatSecondsToMin(sec: number): string {
  if (!Number.isFinite(sec) || sec <= 0) return "0:00";
  const mins = Math.floor(sec / 60);
  const rem = Math.floor(sec % 60);
  return `${mins}:${String(rem).padStart(2, "0")}`;
}

function mapApiPayloadToVideo(id: string, data: Record<string, unknown>): EpornerVideo {
  const defaultThumb =
    data.defaultThumb && typeof data.defaultThumb === "object"
      ? (data.defaultThumb as EpornerVideo["default_thumb"])
      : { size: "big", width: 640, height: 360, src: "/logo.webp" };
  const thumbs = Array.isArray(data.thumbs)
    ? (data.thumbs as EpornerVideo["thumbs"])
    : [defaultThumb];
  const lengthSec = Number(data.lengthSec) || 0;

  return {
    id: (data.id as string) || id,
    title: (data.title as string) || "HD Video",
    keywords: (data.keywords as string) || "",
    views: Number(data.views) || 0,
    rate: (data.rate as string) || "0",
    url: "",
    added: typeof data.addedAt === "string" ? data.addedAt : "",
    length_sec: lengthSec,
    length_min: (data.lengthMin as string) || formatSecondsToMin(lengthSec),
    embed:
      typeof data.embedUrl === "string" && data.embedUrl
        ? data.embedUrl
        : `https://www.eporner.com/embed/${id}`,
    default_thumb: defaultThumb,
    thumbs,
  };
}

export function LibraryClient() {
  const { watchHistory, likedVideos, clearHistory } = useUI();
  const [videosById, setVideosById] = useState<Record<string, EpornerVideo>>({});
  const [loading, setLoading] = useState(false);

  const uniqueIds = useMemo(() => {
    const merged = [...watchHistory, ...likedVideos];
    return Array.from(new Set(merged)).slice(0, MAX_LIBRARY_ITEMS);
  }, [watchHistory, likedVideos]);

  useEffect(() => {
    if (uniqueIds.length === 0) {
      setLoading(false);
      return;
    }

    const missingIds = uniqueIds.filter((id) => !videosById[id]);
    if (missingIds.length === 0) {
      setLoading(false);
      return;
    }

    let cancelled = false;
    setLoading(true);

    (async () => {
      const fetched: Record<string, EpornerVideo> = {};
      // Fetch in small batches of 6 to avoid flooding origin/CDN on large histories
      for (let i = 0; i < missingIds.length; i += 6) {
        if (cancelled) return;
        const batch = missingIds.slice(i, i + 6);
        await Promise.all(
          batch.map(async (id) => {
            try {
              const res = await fetch(`/api/videos/${encodeURIComponent(id)}`);
              if (!res.ok) return;
              const data = (await res.json()) as Record<string, unknown>;
              fetched[id] = mapApiPayloadToVideo(id, data);
            } catch {
              // Ignore individual fetch errors
            }
          })
        );
      }

      if (!cancelled) {
        setVideosById((prev) => ({ ...prev, ...fetched }));
        setLoading(false);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [uniqueIds]); // eslint-disable-line react-hooks/exhaustive-deps

  // Filter videos that are in the user's local history / likes
  const historyList = watchHistory
    .slice(0, MAX_LIBRARY_ITEMS)
    .map((id) => videosById[id])
    .filter((v): v is EpornerVideo => !!v);

  const likesList = likedVideos
    .slice(0, MAX_LIBRARY_ITEMS)
    .map((id) => videosById[id])
    .filter((v): v is EpornerVideo => !!v);

  return (
    <div className="container mx-auto px-4 py-6 text-left space-y-12">
      {/* Page Header */}
      <div className="border-b border-white/5 pb-4 flex items-center gap-3">
        <div className="p-3 bg-red-600/10 rounded-full border border-red-600/20 text-red-500">
          <Library className="h-6 w-6" />
        </div>
        <div>
          <h1 className="text-xl md:text-2xl font-bold text-white">My Library</h1>
          <p className="text-xs text-muted-foreground mt-0.5 font-mono">Local watch history and liked videos</p>
        </div>
      </div>

      {/* 1. Watch History Section */}
      <div className="space-y-4">
        <div className="flex items-center justify-between border-b border-white/5 pb-2">
          <h2 className="text-sm sm:text-base font-bold uppercase tracking-wider flex items-center gap-2">
            <Clock className="h-4 w-4 text-red-500" />
            Watch History ({historyList.length})
          </h2>
          {watchHistory.length > 0 && (
            <button
              onClick={clearHistory}
              className="text-xs font-semibold text-red-500 hover:text-red-400 flex items-center gap-1 cursor-pointer transition-colors"
            >
              <Trash2 className="h-3.5 w-3.5" />
              <span>Clear All</span>
            </button>
          )}
        </div>

        {loading && watchHistory.length > 0 && historyList.length === 0 ? (
          <p className="text-xs sm:text-sm text-muted-foreground italic py-6">
            Loading your watch history...
          </p>
        ) : historyList.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {historyList.map((video) => (
              <VideoCard key={video.id} video={video} />
            ))}
          </div>
        ) : (
          <p className="text-xs sm:text-sm text-muted-foreground italic py-6">
            No watch history yet. Start playing videos to add them here.
          </p>
        )}
      </div>

      {/* 2. Liked Videos Section */}
      <div className="space-y-4 pt-4">
        <div className="border-b border-white/5 pb-2">
          <h2 className="text-sm sm:text-base font-bold uppercase tracking-wider flex items-center gap-2">
            <ThumbsUp className="h-4 w-4 text-red-500" />
            Liked Videos ({likesList.length})
          </h2>
        </div>

        {loading && likedVideos.length > 0 && likesList.length === 0 ? (
          <p className="text-xs sm:text-sm text-muted-foreground italic py-6">
            Loading your liked videos...
          </p>
        ) : likesList.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {likesList.map((video) => (
              <VideoCard key={video.id} video={video} />
            ))}
          </div>
        ) : (
          <p className="text-xs sm:text-sm text-muted-foreground italic py-6">
            No liked videos yet. Click the Like 👍 button on a video to save it here.
          </p>
        )}
      </div>
    </div>
  );
}
