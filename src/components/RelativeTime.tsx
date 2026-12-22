"use client";

import { useEffect, useState } from "react";
import { formatDate, formatRelative } from "@/lib/data";

/**
 * Renders a CDR-style relative timestamp ("2 hours ago") that updates on the
 * client. SSR/first paint shows the absolute date to avoid hydration mismatch.
 */
export default function RelativeTime({
  date,
  className,
}: {
  date: string;
  className?: string;
}) {
  const [label, setLabel] = useState(() => formatDate(date));

  useEffect(() => {
    setLabel(formatRelative(date));
  }, [date]);

  return (
    <time dateTime={date} suppressHydrationWarning className={className}>
      {label}
    </time>
  );
}
