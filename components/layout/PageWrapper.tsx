"use client";

import { useUI } from "./UIContext";

export function PageWrapper({
  children,
  footer,
}: {
  children: React.ReactNode;
  footer?: React.ReactNode;
}) {
  const { isSidebarCollapsed } = useUI();
  return (
    <div
      className={`flex-1 flex flex-col min-w-0 transition-all duration-200 min-h-[calc(100dvh-3.5rem)] ${
        isSidebarCollapsed ? "md:pl-[72px]" : "md:pl-60"
      }`}
    >
      <main className="flex-1 min-w-0">{children}</main>
      {footer}
    </div>
  );
}
