import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as atmaStirData from '../src/data/atmaStirData.js';
import {
  FALLBACK_PACKETS,
  NAV_LINKS,
  WHY_ATMA_FEATURES,
  BRANCHES,
  HERO_HIGHLIGHTS,
  WHATSAPP_NUMBER,
  WHATSAPP_DISPLAY,
  buildWhatsAppUrl,
  formatRupiah,
  formatTrainingQuota,
  formatCarTypeLabel,
  normalizePacketsResponse,
} from '../src/data/atmaStirData.js';

const PROJECT_ROOT = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  '..'
);

const BINARY_EXTENSIONS = new Set([
  '.png',
  '.jpg',
  '.jpeg',
  '.webp',
  '.gif',
  '.ico',
  '.woff',
  '.woff2',
  '.ttf',
  '.eot',
  '.pdf',
]);

function collectTextFiles(dirPath) {
  const results = [];
  for (const entry of fs.readdirSync(dirPath, { withFileTypes: true })) {
    const fullPath = path.join(dirPath, entry.name);
    if (entry.isDirectory()) {
      results.push(...collectTextFiles(fullPath));
    } else if (
      entry.isFile() &&
      !BINARY_EXTENSIONS.has(path.extname(entry.name).toLowerCase())
    ) {
      results.push(fullPath);
    }
  }
  return results;
}

test('FALLBACK_PACKETS matches exact API structure without description or features', () => {
  assert.equal(FALLBACK_PACKETS.length, 6);
  assert.deepEqual(
    FALLBACK_PACKETS.map((p) => p.id),
    [4, 5, 6, 1, 2, 3]
  );

  for (const pkt of FALLBACK_PACKETS) {
    assert.deepEqual(
      Object.keys(pkt).sort(),
      ['best_seller', 'car_type', 'id', 'name', 'price', 'training_quota']
    );
    assert.equal(typeof pkt.id, 'number');
    assert.equal(typeof pkt.name, 'string');
    assert.ok(pkt.name.length > 0);
    assert.equal(typeof pkt.training_quota, 'number');
    assert.ok(pkt.training_quota > 0);
    assert.equal(typeof pkt.price, 'number');
    assert.ok(pkt.price >= 0);
    assert.ok(['manual', 'matic'].includes(pkt.car_type));
    assert.equal(typeof pkt.best_seller, 'boolean');
  }

  assert.deepEqual(FALLBACK_PACKETS[1], {
    id: 5,
    name: 'Paket Reguler 10 Jam Matic',
    training_quota: 10,
    price: 850000,
    car_type: 'matic',
    best_seller: true,
  });
  assert.deepEqual(FALLBACK_PACKETS[4], {
    id: 2,
    name: 'Paket Reguler 10 Jam Manual',
    training_quota: 10,
    price: 750000,
    car_type: 'manual',
    best_seller: true,
  });
});

test('legacy pricing exports are removed', () => {
  assert.equal('PRICING_MANUAL' in atmaStirData, false);
  assert.equal('PRICING_MATIC' in atmaStirData, false);
  assert.equal('ALL_PACKAGES' in atmaStirData, false);
  assert.equal(typeof WHATSAPP_NUMBER, 'string');
  assert.equal(typeof WHATSAPP_DISPLAY, 'string');
  assert.equal(typeof buildWhatsAppUrl, 'function');
  assert.ok(Array.isArray(HERO_HIGHLIGHTS));
});

test('formatters format price, training_quota, and car_type accurately', () => {
  assert.equal(formatRupiah(850000), 'Rp 850.000');
  assert.equal(formatRupiah(1050000), 'Rp 1.050.000');
  assert.equal(formatRupiah(0), 'Rp 0');
  assert.equal(formatTrainingQuota(10), '10 Jam Latihan');
  assert.equal(formatTrainingQuota(5), '5 Jam Latihan');
  assert.equal(formatCarTypeLabel('manual'), 'Manual');
  assert.equal(formatCarTypeLabel('matic'), 'Matic');
  assert.equal(formatCarTypeLabel('MATIC'), 'Matic');
});

test('normalizePacketsResponse validates valid API data, coerces numeric strings, and rejects empty/malformed payloads', () => {
  const valid = normalizePacketsResponse({
    data: [
      {
        id: 5,
        name: 'Paket Reguler 10 Jam Matic',
        training_quota: '10',
        price: '850000',
        car_type: 'MATIC',
        best_seller: 1,
        description: 'ignored',
        features: ['ignored'],
      },
      {
        id: 1,
        name: 'Paket Dasar 5 Jam Manual',
        training_quota: 5,
        price: 450000,
        car_type: 'manual',
        best_seller: 'false',
      },
      {
        id: 2,
        name: 'Boolean Price Rejected',
        training_quota: 5,
        price: false,
        car_type: 'manual',
      },
      {
        id: 3,
        name: 'Boolean Quota Rejected',
        training_quota: true,
        price: 500000,
        car_type: 'manual',
      },
      {
        id: '   ',
        name: 'Whitespace Id Rejected',
        training_quota: '   ',
        price: '   ',
        car_type: 'manual',
      },
      {
        id: null,
        name: 'Invalid Item',
        training_quota: 5,
        price: 500000,
        car_type: 'manual',
      },
      {
        id: 9,
        name: '',
        training_quota: 0,
        price: -100,
        car_type: 'unknown',
      },
    ],
  });

  assert.deepEqual(valid, [
    {
      id: 5,
      name: 'Paket Reguler 10 Jam Matic',
      training_quota: 10,
      price: 850000,
      car_type: 'matic',
      best_seller: true,
    },
    {
      id: 1,
      name: 'Paket Dasar 5 Jam Manual',
      training_quota: 5,
      price: 450000,
      car_type: 'manual',
      best_seller: false,
    },
  ]);

  assert.equal(normalizePacketsResponse({ data: [] }), null);
  assert.equal(normalizePacketsResponse({ data: [{ id: null, name: 'Bad' }] }), null);
  assert.equal(
    normalizePacketsResponse({
      data: [{ id: 1, name: 'Bool Price', training_quota: 5, price: false, car_type: 'manual' }],
    }),
    null
  );
  assert.equal(
    normalizePacketsResponse({
      data: [{ id: 1, name: 'Bool Quota', training_quota: true, price: 450000, car_type: 'manual' }],
    }),
    null
  );
  assert.equal(normalizePacketsResponse(null), null);
  assert.equal(normalizePacketsResponse(undefined), null);
  assert.equal(normalizePacketsResponse({}), null);
  assert.equal(normalizePacketsResponse('invalid'), null);
});

test('WHY_ATMA_FEATURES has 7 persuasive items with expected icons and NAV_LINKS includes keunggulan after hero', () => {
  assert.equal(WHY_ATMA_FEATURES.length, 7);
  assert.deepEqual(
    WHY_ATMA_FEATURES.map((item) => item.icon),
    ['car', 'compass', 'route', 'calendar', 'shield', 'pedals', 'instructor']
  );
  for (const item of WHY_ATMA_FEATURES) {
    assert.equal(typeof item.id, 'string');
    assert.ok(item.id.length > 0);
    assert.equal(typeof item.title, 'string');
    assert.ok(item.title.length > 0);
    assert.equal(typeof item.description, 'string');
    assert.ok(item.description.length > 0);
  }

  assert.deepEqual(
    NAV_LINKS.map((link) => link.id),
    ['hero', 'keunggulan', 'harga', 'review', 'kontak']
  );
  assert.deepEqual(NAV_LINKS[1], {
    id: 'keunggulan',
    label: 'Keunggulan',
    href: '#keunggulan',
  });
});

test('zero mentions of SIM or sertifikat across all exported data', () => {
  const serialized = JSON.stringify({
    FALLBACK_PACKETS,
    WHY_ATMA_FEATURES,
    BRANCHES,
    NAV_LINKS,
    HERO_HIGHLIGHTS,
  });
  assert.doesNotMatch(serialized, /\bSIM\b/i);
  assert.doesNotMatch(serialized, /sertifikat/i);
});

test('codebase-wide guard: zero mentions of SIM or sertifikat across src/ and index.html', () => {
  const filesToScan = [
    ...collectTextFiles(path.join(PROJECT_ROOT, 'src')),
    path.join(PROJECT_ROOT, 'index.html'),
  ];

  assert.ok(
    filesToScan.length >= 12,
    `Expected to scan at least 12 source files, got ${filesToScan.length}`
  );

  for (const filePath of filesToScan) {
    const relativePath = path.relative(PROJECT_ROOT, filePath);
    const content = fs.readFileSync(filePath, 'utf8');
    assert.doesNotMatch(
      content,
      /\bsim\b/i,
      `Found prohibited word "SIM" in ${relativePath}`
    );
    assert.doesNotMatch(
      content,
      /sertifikat/i,
      `Found prohibited word "sertifikat" in ${relativePath}`
    );
  }
});

test('PricingSection.jsx and WhatsappContact.jsx contain zero references to legacy package properties or exports', () => {
  const targetFiles = [
    'src/components/PricingSection.jsx',
    'src/components/WhatsappContact.jsx',
  ];

  const legacyTokens = [
    'pkg.description',
    'pkg.features',
    'pkg.sessions',
    'pkg.popular',
    'pkg.category',
    'pkg.duration',
    'pkg.badge',
    'activePackage.description',
    'activePackage.features',
    'activePackage.sessions',
    'activePackage.popular',
    'activePackage.category',
    'activePackage.duration',
    'activePackage.badge',
    'ALL_PACKAGES',
    'PRICING_MANUAL',
    'PRICING_MATIC',
  ];

  for (const relPath of targetFiles) {
    const content = fs.readFileSync(path.join(PROJECT_ROOT, relPath), 'utf8');
    for (const token of legacyTokens) {
      assert.equal(
        content.includes(token),
        false,
        `Expected ${relPath} not to contain legacy token "${token}"`
      );
    }
  }
});
