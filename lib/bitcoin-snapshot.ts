import {
  issuedSupplyAtHeight,
  isValidBlockHeight,
  isValidCirculatingSupply,
  isValidPriceUpdatedAt,
  isValidPriceUsd,
  type BitcoinApiPayload,
  type SupplySource,
} from '@/lib/bitcoin';

const BRK_API = 'https://bitview.space/api';
const MEMPOOL_API = 'https://mempool.space/api';
const USER_AGENT = 'treybrunson.com/1.0 (+https://treybrunson.com)';
const SSR_TIMEOUT_MS = 1_500;
const MEMORY_CACHE_TTL_MS = 15_000;

type PriceReading = {
  priceUsd: number;
  priceUpdatedAt: number;
};

type CachedSnapshot = {
  payload: BitcoinApiPayload;
  complete: boolean;
  expiresAtMs: number;
};

let cachedSnapshot: CachedSnapshot | null = null;
let inFlightSnapshot: Promise<CachedSnapshot | null> | null = null;

async function fetchWithTimeout(url: string, accept: string): Promise<Response> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), SSR_TIMEOUT_MS);
  try {
    return await fetch(url, {
      headers: {
        Accept: accept,
        'User-Agent': USER_AGENT,
      },
      cache: 'no-store',
      signal: controller.signal,
    });
  } finally {
    clearTimeout(timeout);
  }
}

async function fetchTipHeight(baseUrl: string): Promise<number> {
  const response = await fetchWithTimeout(`${baseUrl}/blocks/tip/height`, 'text/plain');
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  const raw = (await response.text()).trim();
  if (!/^\d+$/.test(raw)) throw new Error('Non-integer tip height');
  const height = Number(raw);
  if (!isValidBlockHeight(height)) throw new Error('Tip height out of bounds');
  return height;
}

async function fetchPrice(baseUrl: string, fetchedAt: number): Promise<PriceReading> {
  const response = await fetchWithTimeout(`${baseUrl}/v1/prices`, 'application/json');
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  const prices = (await response.json()) as { USD?: unknown; time?: unknown };
  if (!isValidPriceUsd(prices?.USD) || !isValidPriceUpdatedAt(prices?.time, fetchedAt)) {
    throw new Error('Price payload out of bounds');
  }
  return { priceUsd: prices.USD, priceUpdatedAt: prices.time };
}

function extractSupplyNumber(body: unknown): number | null {
  if (typeof body === 'number') return body;
  if (typeof body === 'string') {
    const trimmed = body.trim();
    return /^\d+(?:\.\d+)?$/.test(trimmed) ? Number(trimmed) : null;
  }
  if (Array.isArray(body) && body.length > 0) {
    return extractSupplyNumber(body[body.length - 1]);
  }
  if (body && typeof body === 'object') {
    const record = body as Record<string, unknown>;
    if ('data' in record) return extractSupplyNumber(record.data);
    if ('value' in record) return extractSupplyNumber(record.value);
  }
  return null;
}

async function fetchBrkSupply(): Promise<number> {
  const response = await fetchWithTimeout(
    `${BRK_API}/series/circulating_supply/height/latest`,
    'application/json',
  );
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  const text = await response.text();
  let parsed: unknown;
  try {
    parsed = JSON.parse(text);
  } catch {
    parsed = text;
  }
  const supply = extractSupplyNumber(parsed);
  if (!isValidCirculatingSupply(supply)) throw new Error('Supply out of bounds');
  return supply;
}

async function loadSnapshot(): Promise<CachedSnapshot | null> {
  const fetchedAt = Math.floor(Date.now() / 1000);

  const [heightResult, priceResult, supplyResult] = await Promise.allSettled([
    fetchTipHeight(BRK_API).catch(() => fetchTipHeight(MEMPOOL_API)),
    fetchPrice(BRK_API, fetchedAt).catch(() => fetchPrice(MEMPOOL_API, fetchedAt)),
    fetchBrkSupply(),
  ]);

  const blockHeight = heightResult.status === 'fulfilled' ? heightResult.value : null;
  const price = priceResult.status === 'fulfilled' ? priceResult.value : null;
  const brkSupply = supplyResult.status === 'fulfilled' ? supplyResult.value : null;

  let circulatingSupply: number | null = null;
  let supplySource: SupplySource | null = null;
  if (brkSupply !== null) {
    circulatingSupply = brkSupply;
    supplySource = 'utxo';
  } else if (blockHeight !== null) {
    circulatingSupply = issuedSupplyAtHeight(blockHeight);
    supplySource = 'scheduled';
  }

  if (price === null && circulatingSupply === null) {
    return null;
  }

  const complete = price !== null && blockHeight !== null && circulatingSupply !== null;
  return {
    payload: {
      blockHeight,
      circulatingSupply,
      supplySource,
      priceUsd: price?.priceUsd ?? null,
      priceUpdatedAt: price?.priceUpdatedAt ?? null,
      fetchedAt,
    },
    complete,
    expiresAtMs: Date.now() + MEMORY_CACHE_TTL_MS,
  };
}

/**
 * Best-effort SSR snapshot so the hero Bitcoin widget renders real numbers on first
 * paint without flashing "Loading" / "—". Never throws and caps latency at SSR_TIMEOUT_MS.
 */
export async function getInitialBitcoinSnapshot(): Promise<BitcoinApiPayload | null> {
  if (cachedSnapshot && cachedSnapshot.complete && Date.now() < cachedSnapshot.expiresAtMs) {
    return cachedSnapshot.payload;
  }

  if (!inFlightSnapshot) {
    inFlightSnapshot = loadSnapshot()
      .then((entry) => {
        if (entry?.complete) {
          cachedSnapshot = entry;
        }
        return entry;
      })
      .catch(() => null)
      .finally(() => {
        inFlightSnapshot = null;
      });
  }

  const entry = await inFlightSnapshot;
  return entry?.payload ?? null;
}
