import { LibraryClient } from "@/components/video/LibraryClient";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Library",
  description: "Your personal video library on LustHub — browse your watch history and liked videos.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function LibraryPage() {
  return <LibraryClient />;
}
