import fs from 'fs';
import path from 'path';
import zlib from 'zlib';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const iconsDir = path.join(__dirname, '..', 'public', 'icons');

if (!fs.existsSync(iconsDir)) {
  fs.mkdirSync(iconsDir, { recursive: true });
}

// Aafaq Horizon & Guiding Star icon generator
function createAafaqIconPng(width, height, isMaskable = false) {
  const lineLength = width * 4 + 1;
  const rawData = Buffer.alloc(height * lineLength);

  const cx = width / 2;
  const cy = height / 2;
  const scale = width / 512;

  for (let y = 0; y < height; y++) {
    const offset = y * lineLength;
    rawData[offset] = 0; // Filter type 0 (None)
    for (let x = 0; x < width; x++) {
      const pxOffset = offset + 1 + x * 4;
      
      const dx = x - cx;
      const dy = y - cy;

      // Horizon arc: quadratic curve approx around y = cy + 40*scale with curvature
      // Arc formula: y_arc = cy + 50*scale - 0.0018 * (dx**2) / scale
      const arcY = cy + 70 * scale - 0.0022 * (dx * dx) / scale;
      const distToArc = Math.abs(y - arcY);
      const inHorizon = distToArc < 5 * scale && Math.abs(dx) < 170 * scale;

      const arc2Y = cy + 100 * scale - 0.0016 * (dx * dx) / scale;
      const distToArc2 = Math.abs(y - arc2Y);
      const inHorizon2 = distToArc2 < 3 * scale && Math.abs(dx) < 130 * scale;

      // Star center at (cx, cy - 60*scale)
      const starCy = cy - 60 * scale;
      const sx = Math.abs(x - cx);
      const sy = Math.abs(y - starCy);

      // 8-point star test: diamond 1 (|x|/a + |y|/b <= 1) and diamond 2 rotated 45 deg
      const inDiamond1 = (sx / (16 * scale)) + (sy / (60 * scale)) <= 1;
      const inDiamond2 = (sx / (60 * scale)) + (sy / (16 * scale)) <= 1;
      
      const u = (sx + sy) / Math.SQRT2;
      const v = Math.abs(sx - sy) / Math.SQRT2;
      const inDiamond3 = (u / (12 * scale)) + (v / (42 * scale)) <= 1;
      const inDiamond4 = (u / (42 * scale)) + (v / (12 * scale)) <= 1;

      const inStar = inDiamond1 || inDiamond2 || inDiamond3 || inDiamond4;
      const inStarCore = sx * sx + sy * sy < (7 * scale) ** 2;

      // Border rim if not maskable
      const inBorder = !isMaskable && (
        Math.abs(Math.max(Math.abs(dx), Math.abs(dy)) - 230 * scale) < 2 * scale
      );

      if (inStarCore) {
        rawData[pxOffset] = 255;
        rawData[pxOffset + 1] = 255;
        rawData[pxOffset + 2] = 255;
        rawData[pxOffset + 3] = 255;
      } else if (inStar || inHorizon) {
        rawData[pxOffset] = 229;     // #E5C778 / #B8964B gold
        rawData[pxOffset + 1] = 199;
        rawData[pxOffset + 2] = 120;
        rawData[pxOffset + 3] = 255;
      } else if (inHorizon2 || inBorder) {
        rawData[pxOffset] = 184;     // Soft gold
        rawData[pxOffset + 1] = 150;
        rawData[pxOffset + 2] = 75;
        rawData[pxOffset + 3] = 200;
      } else {
        // Deep Green #1F5C4D base gradient
        const grad = (y / height) * 20;
        rawData[pxOffset] = Math.max(20, 31 - grad);
        rawData[pxOffset + 1] = Math.max(50, 92 - grad);
        rawData[pxOffset + 2] = Math.max(45, 77 - grad);
        rawData[pxOffset + 3] = 255;
      }
    }
  }

  const deflated = zlib.deflateSync(rawData);

  // PNG Signature
  const signature = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);

  // IHDR Chunk
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8; // Bit depth: 8
  ihdr[9] = 6; // Color type: 6 (RGBA)
  ihdr[10] = 0; // Compression: 0
  ihdr[11] = 0; // Filter: 0
  ihdr[12] = 0; // Interlace: 0

  const ihdrChunk = makeChunk('IHDR', ihdr);
  const idatChunk = makeChunk('IDAT', deflated);
  const iendChunk = makeChunk('IEND', Buffer.alloc(0));

  return Buffer.concat([signature, ihdrChunk, idatChunk, iendChunk]);
}

function makeChunk(type, data) {
  const len = data.length;
  const chunk = Buffer.alloc(4 + 4 + len + 4);
  chunk.writeUInt32BE(len, 0);
  chunk.write(type, 4, 4, 'ascii');
  data.copy(chunk, 8);

  const crc = crc32(chunk.subarray(4, 8 + len));
  chunk.writeInt32BE(crc, 8 + len);
  return chunk;
}

// CRC32 implementation
function crc32(buf) {
  let crc = -1;
  for (let i = 0; i < buf.length; i++) {
    crc = (crc >>> 8) ^ table[(crc ^ buf[i]) & 0xff];
  }
  return crc ^ -1;
}

const table = new Int32Array(256);
for (let i = 0; i < 256; i++) {
  let c = i;
  for (let k = 0; k < 8; k++) {
    c = (c & 1) ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  }
  table[i] = c;
}

console.log('Generating Aafaq geometric horizon PWA icons...');
const icon192 = createAafaqIconPng(192, 192, false);
const icon512 = createAafaqIconPng(512, 512, false);
const iconMaskable = createAafaqIconPng(512, 512, true);

fs.writeFileSync(path.join(iconsDir, 'icon-192.png'), icon192);
fs.writeFileSync(path.join(iconsDir, 'icon-512.png'), icon512);
fs.writeFileSync(path.join(iconsDir, 'icon-maskable-512.png'), iconMaskable);

console.log('Aafaq PWA icons created successfully in public/icons/');
