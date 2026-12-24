// پس‌زمینه‌ها یک بار ساخته و ذخیره می‌شوند تا بازی سبک بماند
import { WIDTH, HEIGHT } from './renderer.js';

export const FLOOR_Y = 600;

export function createSunsetTemple() {
  const layer = document.createElement('canvas');
  layer.width = WIDTH;
  layer.height = HEIGHT;
  const c = layer.getContext('2d');

  // آسمان غروب
  const sky = c.createLinearGradient(0, 0, 0, FLOOR_Y);
  sky.addColorStop(0, '#3b1c6b');
  sky.addColorStop(0.55, '#e8506e');
  sky.addColorStop(1, '#ffc15e');
  c.fillStyle = sky;
  c.fillRect(0, 0, WIDTH, FLOOR_Y);

  // خورشید
  c.fillStyle = '#fff0b3';
  c.beginPath();
  c.arc(640, 390, 130, 0, Math.PI * 2);
  c.fill();

  // کوه‌های دور
  c.fillStyle = '#8a3670';
  c.beginPath();
  c.moveTo(0, FLOOR_Y);
  [[0, 450], [180, 330], [360, 480], [560, 420], [820, 500], [1030, 340], [1280, 470]]
    .forEach(([x, y]) => c.lineTo(x, y));
  c.lineTo(WIDTH, FLOOR_Y);
  c.fill();

  // دروازه معبد در دو طرف
  c.fillStyle = '#5a1f4f';
  for (const x of [90, 990]) {
    c.fillRect(x + 25, 310, 26, 290);
    c.fillRect(x + 149, 310, 26, 290);
    c.fillRect(x - 10, 285, 220, 30);
    c.fillRect(x + 15, 345, 170, 18);
  }

  // زمین مبارزه
  c.fillStyle = '#d9774a';
  c.fillRect(0, FLOOR_Y, WIDTH, HEIGHT - FLOOR_Y);
  c.fillStyle = '#7a2f3d';
  c.fillRect(0, FLOOR_Y, WIDTH, 8);

  return layer;
}
