// Тема ставится раньше, чем нарисуется страница: иначе тёмный магазин открывался бы белой вспышкой.
// Ключ тот же, что в src/lib/state.js. Память браузера может быть закрыта: тогда магазин светлый.
try {
  document.documentElement.dataset.theme = localStorage.getItem('shop.theme') === 'dark' ? 'dark' : 'light';
} catch {
  document.documentElement.dataset.theme = 'light';
}
