import test from 'node:test';
import assert from 'node:assert/strict';
import {
  PACKETS_API_URL,
  resolvePacketsApiUrl,
  fetchPacketsFromApi,
  usePackets,
} from '../src/hooks/usePackets.js';

test('resolvePacketsApiUrl defaults safely and normalizes trailing slashes', () => {
  assert.equal(resolvePacketsApiUrl(undefined), 'http://localhost:8000/api/packets');
  assert.equal(resolvePacketsApiUrl(null), 'http://localhost:8000/api/packets');
  assert.equal(resolvePacketsApiUrl(''), 'http://localhost:8000/api/packets');
  assert.equal(resolvePacketsApiUrl('   '), 'http://localhost:8000/api/packets');
  assert.equal(resolvePacketsApiUrl('///'), 'http://localhost:8000/api/packets');
  assert.equal(
    resolvePacketsApiUrl('http://localhost:8000'),
    'http://localhost:8000/api/packets'
  );
  assert.equal(
    resolvePacketsApiUrl('https://api.atmastir.id/'),
    'https://api.atmastir.id/api/packets'
  );
  assert.equal(
    resolvePacketsApiUrl('https://api.atmastir.id///'),
    'https://api.atmastir.id/api/packets'
  );
});

test('PACKETS_API_URL and usePackets are safely importable in Node without Vite env', () => {
  assert.equal(PACKETS_API_URL, 'http://localhost:8000/api/packets');
  assert.equal(typeof usePackets, 'function');
});

test('fetchPacketsFromApi returns normalized packets on 200 valid payload', async () => {
  const calls = [];
  const controller = new AbortController();
  const mockFetch = async (url, options) => {
    calls.push({ url, options });
    return {
      ok: true,
      status: 200,
      async json() {
        return {
          data: [
            {
              id: 10,
              name: 'Paket Custom 8 Jam Matic',
              training_quota: '8',
              price: '790000',
              car_type: 'MATIC',
              best_seller: true,
            },
            {
              id: 11,
              name: 'Paket Custom 6 Jam Manual',
              training_quota: 6,
              price: 550000,
              car_type: 'manual',
              best_seller: false,
            },
          ],
        };
      },
    };
  };

  const result = await fetchPacketsFromApi(
    'http://localhost:8000/api/packets',
    mockFetch,
    controller.signal
  );

  assert.equal(calls.length, 1);
  assert.equal(calls[0].url, 'http://localhost:8000/api/packets');
  assert.deepEqual(calls[0].options, {
    headers: { Accept: 'application/json' },
    signal: controller.signal,
  });
  assert.deepEqual(result, [
    {
      id: 10,
      name: 'Paket Custom 8 Jam Matic',
      training_quota: 8,
      price: 790000,
      car_type: 'matic',
      best_seller: true,
    },
    {
      id: 11,
      name: 'Paket Custom 6 Jam Manual',
      training_quota: 6,
      price: 550000,
      car_type: 'manual',
      best_seller: false,
    },
  ]);
});

test('fetchPacketsFromApi returns null on 500 HTTP error', async () => {
  const mockFetch = async () => ({
    ok: false,
    status: 500,
    async json() {
      return { message: 'Internal Server Error' };
    },
  });

  const result = await fetchPacketsFromApi(
    'http://localhost:8000/api/packets',
    mockFetch
  );
  assert.equal(result, null);
});

test('fetchPacketsFromApi returns null on malformed payload or invalid JSON', async () => {
  const emptyPayloadFetch = async () => ({
    ok: true,
    status: 200,
    async json() {
      return { data: [] };
    },
  });

  const malformedObjectFetch = async () => ({
    ok: true,
    status: 200,
    async json() {
      return {};
    },
  });

  const invalidJsonFetch = async () => ({
    ok: true,
    status: 200,
    async json() {
      throw new SyntaxError('Unexpected token < in JSON');
    },
  });

  assert.equal(
    await fetchPacketsFromApi('http://localhost:8000/api/packets', emptyPayloadFetch),
    null
  );
  assert.equal(
    await fetchPacketsFromApi(
      'http://localhost:8000/api/packets',
      malformedObjectFetch
    ),
    null
  );
  assert.equal(
    await fetchPacketsFromApi('http://localhost:8000/api/packets', invalidJsonFetch),
    null
  );
});

test('fetchPacketsFromApi returns null on network rejection or abort', async () => {
  const networkErrorFetch = async () => {
    throw new TypeError('Failed to fetch');
  };

  const controller = new AbortController();
  const abortErrorFetch = async () => {
    const error = new Error('The operation was aborted');
    error.name = 'AbortError';
    throw error;
  };
  controller.abort();

  assert.equal(
    await fetchPacketsFromApi('http://localhost:8000/api/packets', networkErrorFetch),
    null
  );
  assert.equal(
    await fetchPacketsFromApi(
      'http://localhost:8000/api/packets',
      abortErrorFetch,
      controller.signal
    ),
    null
  );
});
