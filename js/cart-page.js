// ========================================
// СТРАНИЦА КОРЗИНЫ: рендер товаров
// ========================================

(function () {
  'use strict';

  const cartItemsContainer = document.querySelector('#cart-items');
  const cartEmpty = document.querySelector('#cart-empty');
  const cartSummary = document.querySelector('#cart-summary');
  const cartTotal = document.querySelector('#cart-total');
  const clearCartBtn = document.querySelector('#clear-cart-btn');

  // Проверяем, что мы на странице корзины
  if (!cartItemsContainer || typeof getCart !== 'function') {
    return;
  }

  // Рендер корзины
  function renderCart() {
    const cart = getCart();
    cartItemsContainer.innerHTML = '';

    if (cart.length === 0) {
      cartEmpty.style.display = 'block';
      cartSummary.style.display = 'none';
      return;
    }

    cartEmpty.style.display = 'none';
    cartSummary.style.display = 'block';

    cart.forEach(function (item) {
      const row = document.createElement('div');
      row.classList.add('cart-item');
      row.style.cssText = 'display: flex; gap: var(--spacing-md); padding: var(--spacing-md); border: 1px solid var(--color-border); border-radius: var(--border-radius); margin-bottom: var(--spacing-sm); align-items: center; flex-wrap: wrap;';

      // Изображение
      const img = document.createElement('img');
      img.src = item.image;
      img.alt = item.title;
      img.style.cssText = 'width: 80px; height: 80px; object-fit: cover; border-radius: var(--border-radius-sm);';
      row.appendChild(img);

      // Информация о товаре
      const info = document.createElement('div');
      info.style.cssText = 'flex: 1; min-width: 200px;';

      const title = document.createElement('h3');
      title.classList.add('cart-item__title');
      title.textContent = item.title;
      title.style.cssText = 'margin-bottom: var(--spacing-xs); font-size: var(--font-size-base);';
      info.appendChild(title);

      const price = document.createElement('p');
      price.classList.add('cart-item__price');
      price.textContent = item.price.toLocaleString('ru-RU') + ' ₽';
      price.style.cssText = 'color: var(--color-primary); font-weight: 600; margin: 0;';
      info.appendChild(price);

      row.appendChild(info);

      // Управление количеством
      const quantityControls = document.createElement('div');
      quantityControls.style.cssText = 'display: flex; align-items: center; gap: var(--spacing-xs);';

      const minusBtn = document.createElement('button');
      minusBtn.type = 'button';
      minusBtn.textContent = '−';
      minusBtn.classList.add('btn');
      minusBtn.style.cssText = 'padding: 4px 12px;';
      minusBtn.addEventListener('click', function () {
        updateQuantity(item.id, item.quantity - 1);
        renderCart();
      });
      quantityControls.appendChild(minusBtn);

      const quantityDisplay = document.createElement('span');
      quantityDisplay.textContent = item.quantity;
      quantityDisplay.style.cssText = 'min-width: 30px; text-align: center; font-weight: 600;';
      quantityControls.appendChild(quantityDisplay);

      const plusBtn = document.createElement('button');
      plusBtn.type = 'button';
      plusBtn.textContent = '+';
      plusBtn.classList.add('btn');
      plusBtn.style.cssText = 'padding: 4px 12px;';
      plusBtn.addEventListener('click', function () {
        updateQuantity(item.id, item.quantity + 1);
        renderCart();
      });
      quantityControls.appendChild(plusBtn);

      row.appendChild(quantityControls);

      // Сумма за позицию
      const itemTotal = document.createElement('div');
      itemTotal.style.cssText = 'min-width: 100px; text-align: right; font-weight: 600;';
      itemTotal.textContent = (item.price * item.quantity).toLocaleString('ru-RU') + ' ₽';
      row.appendChild(itemTotal);

      // Кнопка удаления
      const removeBtn = document.createElement('button');
      removeBtn.type = 'button';
      removeBtn.textContent = '✕';
      removeBtn.classList.add('btn');
      removeBtn.style.cssText = 'background: var(--color-accent); padding: 4px 12px;';
      removeBtn.addEventListener('click', function () {
        removeFromCart(item.id);
        renderCart();
      });
      row.appendChild(removeBtn);

      cartItemsContainer.appendChild(row);
    });

    // Обновляем итоговую сумму
    const total = calculateTotal();
    cartTotal.textContent = total.toLocaleString('ru-RU') + ' ₽';
  }

  // Очистка корзины
  if (clearCartBtn) {
    clearCartBtn.addEventListener('click', function () {
      if (confirm('Вы уверены, что хотите очистить корзину?')) {
        clearCart();
        renderCart();
      }
    });
  }

  // Первичный рендер
  renderCart();

})();