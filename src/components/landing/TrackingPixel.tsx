"use client";

import { useEffect } from "react";

export function TrackingPixel({
  clickId,
  pageSlug,
}: {
  clickId?: string;
  pageSlug?: string;
}) {
  useEffect(() => {
    const params = new URLSearchParams();
    if (clickId) params.set("cid", clickId);
    if (pageSlug) params.set("url", `/lp/${pageSlug}`);

    const img = new Image();
    img.src = `/api/track/pixel?${params.toString()}`;
  }, [clickId, pageSlug]);

  return null;
}
