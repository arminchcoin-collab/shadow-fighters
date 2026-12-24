// نقطه شروع بازی (فاز ۰: صفحه آزمایشی)
import { startLoop } from './core/loop.js';
import { createRenderer, WIDTH } from './render/renderer.js';
import { createSunsetTemple, FLOOR_Y } from './render/backgrounds.js';

const canvas = document.getElementById('game');
const renderer = createRenderer(canvas);
const background = createSunsetTemple();

// توپ آزمایشی برای بررسی روانی حرکت
const ball = { x: 200, y: 200, vx: 360, vy: 0, r: 34 };
const taps = [];          // دایره‌های محل لمس
let lastKey = 'none';

canvas.addEventListener('pointerdown', (e) => {
  taps.push({ ...renderer.toGame(e.clientX, e.clientY), age: 0 });
});
window.addEventListener('keydown', (e) => { lastKey = e.code; });

// دکمه تمام‌صفحه (در مرورگرهایی که پشتیبانی می‌کنند)
const fsButton = document.getElementById('fullscreen');
if (document.documentElement.requestFullscreen) {
  fsButton.hidden = false;
  fsButton.addEventListener('click', () => {
    const action = document.fullscreenElement
      ? document.exitFullscreen()
      : document.documentElement.requestFullscreen();
    action.catch(() => {});
  });
}

function update(dt) {
  ball.vy += 1600 * dt; // جاذبه
  ball.x += ball.vx * dt;
  ball.y += ball.vy * dt;
  if (ball.x < ball.r || ball.x > WIDTH - ball.r) ball.vx *= -1;
  if (ball.y > FLOOR_Y - ball.r) {
    ball.y = FLOOR_Y - ball.r;
    ball.vy = -1050;
  }

  for (const tap of taps) tap.age += dt;
  while (taps.length && taps[0].age > 0.5) taps.shift();
}

function render(fps) {
  const { ctx } = renderer;
  renderer.begin();
  ctx.drawImage(background, 0, 0);

  ctx.fillStyle = '#000';
  ctx.beginPath();
  ctx.arc(ball.x, ball.y, ball.r, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = '#fff';
  ctx.lineWidth = 6;
  for (const tap of taps) {
    ctx.globalAlpha = Math.max(0, 1 - tap.age * 2);
    ctx.beginPath();
    ctx.arc(tap.x, tap.y, 20 + tap.age * 140, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;

  ctx.fillStyle = '#fff';
  ctx.textAlign = 'center';
  ctx.font = '900 76px system-ui, sans-serif';
  ctx.fillText('SHADOW FIGHTERS', WIDTH / 2, 110);
  ctx.font = '600 28px system-ui, sans-serif';
  ctx.fillText('Tap the screen or press a key', WIDTH / 2, 160);
  ctx.fillText(`FPS: ${fps}    Last key: ${lastKey}`, WIDTH / 2, 670);
}

startLoop(update, render);
