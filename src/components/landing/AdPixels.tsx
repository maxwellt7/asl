"use client";

import { useEffect } from "react";
import { AdPixelConfig } from "@/lib/landing-pages";

export function AdPixels({
  pixels,
  event,
}: {
  pixels?: AdPixelConfig;
  event: "PageView" | "Lead" | "Purchase";
}) {
  useEffect(() => {
    if (!pixels) return;

    if (pixels.metaPixelId) {
      loadMetaPixel(pixels.metaPixelId, event);
    }
    if (pixels.googleAdsId) {
      loadGoogleAdsTag(pixels.googleAdsId);
    }
    if (pixels.googleAnalyticsId) {
      loadGA4(pixels.googleAnalyticsId, event);
    }
    if (pixels.taboolaAccountId) {
      loadTaboolaPixel(pixels.taboolaAccountId, event);
    }
  }, [pixels, event]);

  return null;
}

function loadMetaPixel(pixelId: string, event: string) {
  if (typeof window === "undefined") return;
  const w = window as unknown as Record<string, unknown>;
  if (w.fbq) return;

  const fbq = function (...args: unknown[]) {
    (fbq as unknown as { callMethod?: (...a: unknown[]) => void; queue: unknown[] }).callMethod
      ? (fbq as unknown as { callMethod: (...a: unknown[]) => void }).callMethod(...args)
      : (fbq as unknown as { queue: unknown[] }).queue.push(args);
  };
  (fbq as unknown as { queue: unknown[] }).queue = [];
  w.fbq = fbq;

  const script = document.createElement("script");
  script.async = true;
  script.src = "https://connect.facebook.net/en_US/fbevents.js";
  document.head.appendChild(script);

  (w.fbq as (...args: unknown[]) => void)("init", pixelId);
  (w.fbq as (...args: unknown[]) => void)("track", event);
}

function loadGoogleAdsTag(adsId: string) {
  if (typeof window === "undefined") return;
  const w = window as unknown as Record<string, unknown>;
  if (w.gtag) return;

  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(adsId)}`;
  document.head.appendChild(script);

  w.dataLayer = (w.dataLayer as unknown[]) || [];
  function gtag(...args: unknown[]) {
    (w.dataLayer as unknown[]).push(args);
  }
  w.gtag = gtag;
  gtag("js", new Date());
  gtag("config", adsId);
}

function loadGA4(measurementId: string, event: string) {
  if (typeof window === "undefined") return;
  const w = window as unknown as Record<string, unknown>;

  if (!w.gtag) {
    const script = document.createElement("script");
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`;
    document.head.appendChild(script);

    w.dataLayer = (w.dataLayer as unknown[]) || [];
    function gtag(...args: unknown[]) {
      (w.dataLayer as unknown[]).push(args);
    }
    w.gtag = gtag;
    gtag("js", new Date());
    gtag("config", measurementId);
  }

  const eventMap: Record<string, string> = {
    PageView: "page_view",
    Lead: "generate_lead",
    Purchase: "purchase",
  };
  (w.gtag as (...args: unknown[]) => void)("event", eventMap[event] || event);
}

function loadTaboolaPixel(accountId: string, event: string) {
  if (typeof window === "undefined") return;
  const w = window as unknown as Record<string, unknown>;
  if (w._tfa) return;

  w._tfa = w._tfa || [];
  (w._tfa as unknown[]).push({ notify: "event", name: "page_view", id: accountId });

  if (event !== "PageView") {
    (w._tfa as unknown[]).push({
      notify: "event",
      name: event.toLowerCase(),
      id: accountId,
    });
  }

  const script = document.createElement("script");
  script.async = true;
  script.src = "//cdn.taboola.com/libtrc/unip/" + encodeURIComponent(accountId) + "/tfa.js";
  document.head.appendChild(script);
}
