import { useEffect, useMemo, useState } from 'react';
import {
  FALLBACK_PACKETS,
  normalizePacketsResponse,
} from '../data/atmaStirData.js';

const DEFAULT_API_BASE_URL = 'http://localhost:8000';

/**
 * Resolve the full `/api/packets` endpoint from an optional base URL.
 * Defaults to `http://localhost:8000` when undefined or empty and strips trailing slashes.
 * @param {string | undefined | null} baseUrl
 * @returns {string}
 */
export function resolvePacketsApiUrl(baseUrl) {
  const trimmed = typeof baseUrl === 'string' ? baseUrl.trim() : '';
  const normalizedBase = (trimmed || DEFAULT_API_BASE_URL).replace(/\/+$/, '');
  return `${normalizedBase || DEFAULT_API_BASE_URL}/api/packets`;
}

export const PACKETS_API_URL = resolvePacketsApiUrl(
  import.meta.env?.VITE_API_BASE_URL
);

/**
 * Fetch and normalize packets from the API.
 * Returns `null` on non-OK HTTP status, invalid JSON, malformed payload, or network/abort error.
 * @param {string} [apiUrl]
 * @param {typeof globalThis.fetch} [fetchImpl]
 * @param {AbortSignal} [signal]
 */
export async function fetchPacketsFromApi(
  apiUrl = PACKETS_API_URL,
  fetchImpl = globalThis.fetch,
  signal
) {
  if (typeof fetchImpl !== 'function') {
    return null;
  }

  try {
    const response = await fetchImpl(apiUrl, {
      headers: { Accept: 'application/json' },
      signal,
    });

    if (!response || !response.ok) {
      return null;
    }

    const json = await response.json();
    return normalizePacketsResponse(json);
  } catch {
    return null;
  }
}

/**
 * Load driving course packets from the API with immediate fallback data for first paint.
 */
export function usePackets() {
  const [packets, setPackets] = useState(FALLBACK_PACKETS);
  const [isLoading, setIsLoading] = useState(true);
  const [isLive, setIsLive] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    let isMounted = true;

    async function loadPackets() {
      const livePackets = await fetchPacketsFromApi(
        PACKETS_API_URL,
        globalThis.fetch,
        controller.signal
      );

      if (!isMounted || controller.signal.aborted) {
        return;
      }

      if (livePackets && livePackets.length > 0) {
        setPackets(livePackets);
        setIsLive(true);
      } else {
        setPackets(FALLBACK_PACKETS);
        setIsLive(false);
      }

      setIsLoading(false);
    }

    loadPackets();

    return () => {
      isMounted = false;
      controller.abort();
    };
  }, []);

  const manualPackets = useMemo(
    () =>
      packets
        .filter((p) => p.car_type === 'manual')
        .sort((a, b) => a.price - b.price),
    [packets]
  );

  const maticPackets = useMemo(
    () =>
      packets
        .filter((p) => p.car_type === 'matic')
        .sort((a, b) => a.price - b.price),
    [packets]
  );

  return {
    packets,
    manualPackets,
    maticPackets,
    isLoading,
    isLive,
  };
}
