// Тема ставится раньше, чем нарисуется страница: иначе тёмный магазин открывался бы белой вспышкой.
// Ключ тот же, что в src/lib/state.js. Память браузера может быть закрыта: тогда магазин светлый.
try {
  document.documentElement.dataset.theme = localStorage.getItem('shop.theme') === 'dark' ? 'dark' : 'light';
} catch {
  document.documentElement.dataset.theme = 'light';
}
// Внутри Telegram его файл просим сразу, вместе со страницей: магазин ждёт его перед первым экраном. Адрес тот же, что в src/lib/telegram.js.
if (window.TelegramWebviewProxy || /tgWebApp(?:Data|Version|Platform)=/.test(location.href)) {
  const script = document.createElement('script');
  script.src = 'https://telegram.org/js/telegram-web-app.js';
  script.async = true;
  document.head.append(script);
}
