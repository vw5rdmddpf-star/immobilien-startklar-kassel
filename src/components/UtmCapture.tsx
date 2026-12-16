"use client";

import { useEffect } from "react";

const KEY = "isk_utm";

/** Merkt sich UTM-Parameter der Einstiegsseite (nur sessionStorage, kein Cookie, kein Tracking). */
export function UtmCapture() {
  useEffect(() => {
    try {
      const p = new URLSearchParams(window.location.search);
      const utm = { source: p.get("utm_source"), medium: p.get("utm_medium"), campaign: p.get("utm_campaign") };
      if (utm.source || utm.medium || utm.campaign) sessionStorage.setItem(KEY, JSON.stringify(utm));
    } catch {
      /* sessionStorage nicht verfügbar */
    }
  }, []);
  return null;
}

export function readUtm(): { source?: string; medium?: string; campaign?: string } | undefined {
  try {
    const raw = sessionStorage.getItem(KEY);
    if (!raw) return undefined;
    const u = JSON.parse(raw) as Record<string, string | null>;
    return {
      source: u.source ?? undefined,
      medium: u.medium ?? undefined,
      campaign: u.campaign ?? undefined,
    };
  } catch {
    return undefined;
  }
}
