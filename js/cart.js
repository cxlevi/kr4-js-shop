// ========================================
// КОРЗИНА: добавление, удаление, расчёт суммы, localStorage
// ========================================

(function () {
  'use strict';

  // Ключ для localStorage
  const CART_STORAGE_KEY = 'techstore_cart';

  // Состояние корзины
  let cart = [];

  // Загрузка корзины из localStorage
  function loadCart() {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      if (saved) {
        cart = JSON.parse(saved);
      }
    } catch (e) {
      console.error('Ошибка загрузки корзины:', e);
      cart = [];
    }
  }

  // Сохранение корзины в localStorage
  function saveCart() {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch (e) {
      console.error('Ошибка сохранения корзины:', e);
    }
  }

  // Найти товар в корзине
  function findCartItem(productId) {
    return cart.find(function (item) {
      return item.id === productId;
    });
  }

  // Добавить товар в корзину
  function addToCart(productId) {
    const product = products.find(function (p) {
      return p.id === productId;
    });

    if (!product) {
      console.error('Товар не найден:', productId);
      return;
    }

    const existingItem = findCartItem(productId);

    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      cart.push({
        id: product.id,
        title: product.title,
        price: product.price,
        image: product.image,
        quantity: 1
      });
    }

    saveCart();
    updateCartCounter();
  }

  // Удалить товар из корзины
  function removeFromCart(productId) {
    cart = cart.filter(function (item) {
      return item.id !== productId;
    });
    saveCart();
    updateCartCounter();
  }

  // Изменить количество товара
  function updateQuantity(productId, newQuantity) {
    const item = findCartItem(productId);
    if (!item) return;

    if (newQuantity <= 0) {
      removeFromCart(productId);
      return;
    }

    item.quantity = newQuantity;
    saveCart();
    updateCartCounter();
  }

  // Рассчитать сумму корзины через reduce (требование методички!)
  function calculateTotal() {
    return cart.reduce(function (sum, item) {
      return sum + (item.price * item.quantity);
    }, 0);
  }

  // Рассчитать общее количество товаров
  function calculateTotalItems() {
    return cart.reduce(function (sum, item) {
      return sum + item.quantity;
    }, 0);
  }

  // Обновить счётчик корзины в шапке
  function updateCartCounter() {
    const counter = document.getElementById('cart-counter');
    if (!counter) return;

    const totalItems = calculateTotalItems();

    if (totalItems > 0) {
      counter.textContent = totalItems;
      counter.classList.remove('is-hidden');

      // Анимация "пульса" при обновлении
      counter.classList.add('is-updated');
      setTimeout(function () {
        counter.classList.remove('is-updated');
      }, 200);
    } else {
      counter.classList.add('is-hidden');
    }
}

  // Очистить корзину
  function clearCart() {
    cart = [];
    saveCart();
    updateCartCounter();
  }

  // Экспорт функций в глобальную область (для использования в других файлах)
  window.addToCart = addToCart;
  window.removeFromCart = removeFromCart;
  window.updateQuantity = updateQuantity;
  window.clearCart = clearCart;
  window.calculateTotal = calculateTotal;
  window.getCart = function () { return cart; };

  // Инициализация при загрузке страницы
  loadCart();
  updateCartCounter();

})();