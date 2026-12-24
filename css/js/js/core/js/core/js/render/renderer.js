// مدیریت صفحه رسم: همه چیز روی صفحه مجازی ۱۲۸۰×۷۲۰ طراحی می‌شود
export const WIDTH = 1280;
export const HEIGHT = 720;

export function createRenderer(canvas) {
  const ctx = canvas.getContext('2d');
  const view = { scale: 1, x: 0, y: 0 };

  function resize() {
    // حداکثر دقت ۲ برابر، برای روانی روی گوشی
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(canvas.clientWidth * dpr);
    canvas.height = Math.round(canvas.clientHeight * dpr);
    view.scale = Math.min(canvas.width / WIDTH, canvas.height / HEIGHT);
    view.x = (canvas.width - WIDTH * view.scale) / 2;
    view.y = (canvas.height - HEIGHT * view.scale) / 2;
  }

  // پاک کردن صفحه و آماده‌سازی مقیاس برای هر فریم
  function begin() {
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.fillStyle = '#000';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.setTransform(view.scale, 0, 0, view.scale, view.x, view.y);
  }

  // تبدیل محل لمس روی گوشی به مختصات بازی
  function toGame(clientX, clientY) {
    const rect = canvas.getBoundingClientRect();
    const px = (clientX - rect.left) * (canvas.width / rect.width);
    const py = (clientY - rect.top) * (canvas.height / rect.height);
    return { x: (px - view.x) / view.scale, y: (py - view.y) / view.scale };
  }

  window.addEventListener('resize', resize);
  resize();
  return { ctx, begin, toGame };
}
