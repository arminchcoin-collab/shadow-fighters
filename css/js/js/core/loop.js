// حلقه اصلی بازی: منطق با سرعت ثابت ۶۰ بار در ثانیه اجرا می‌شود
import { clamp } from './utils.js';

const STEP = 1 / 60;

export function startLoop(update, render) {
  let last = performance.now();
  let pending = 0;   // زمانی که هنوز پردازش نشده
  let fps = 60;

  function frame(now) {
    const elapsed = (now - last) / 1000;
    last = now;
    if (elapsed > 0) fps += (1 / elapsed - fps) * 0.05; // میانگین نرم FPS

    // اگر صفحه مدتی پنهان بوده، بازی ناگهان جلو نمی‌پرد
    pending += clamp(elapsed, 0, 0.1);
    while (pending >= STEP) {
      update(STEP);
      pending -= STEP;
    }

    render(Math.round(fps));
    requestAnimationFrame(frame);
  }

  requestAnimationFrame(frame);
}
