// ========================================
// КАТАЛОГ: генерация карточек, поиск, фильтр, сортировка
// ========================================

(function () {
  'use strict';

  // Находим элементы DOM
  const productsGrid = document.querySelector('#products-grid');
  const searchInput = document.querySelector('#search-input');
  const categoryRadios = document.querySelectorAll('input[name="category"]');
  const sortSelect = document.querySelector('#sort-select');
  const productsCount = document.querySelector('#products-count');
  const emptyState = document.querySelector('#empty-state');

  // Проверяем, что элементы существуют
  if (!productsGrid || typeof products === 'undefined') {
    return;
  }

  // Функция создания карточки товара через DOM API
  function createProductCard(product) {
    const article = document.createElement('article');
    article.classList.add('product-card');
    article.dataset.id = product.id; // data-атрибут для идентификации

    // Бейдж
    if (product.badge) {
      const badge = document.createElement('span');
      badge.classList.add('product-card__badge');
      badge.textContent = product.badge;
      article.appendChild(badge);
    }

    // Изображение
    const img = document.createElement('img');
    img.src = product.image;
    img.alt = product.title;
    img.classList.add('product-card__image');
    img.width = 300;
    img.height = 200;
    img.loading = 'lazy';
    article.appendChild(img);

    // Контент
    const content = document.createElement('div');
    content.classList.add('product-card__content');

    const title = document.createElement('h3');
    title.classList.add('product-card__title');
    title.textContent = product.title;
    content.appendChild(title);

    const description = document.createElement('p');
    description.classList.add('product-card__description');
    description.textContent = product.description;
    content.appendChild(description);

    // Футер карточки
    const footer = document.createElement('div');
    footer.classList.add('product-card__footer');

    const price = document.createElement('span');
    price.classList.add('product-card__price');
    price.textContent = product.price.toLocaleString('ru-RU') + ' ₽';
    footer.appendChild(price);

    // Кнопка "В корзину" (новая!)
    const addToCartBtn = document.createElement('button');
    addToCartBtn.classList.add('btn', 'btn--accent');
    addToCartBtn.type = 'button';
    addToCartBtn.textContent = 'В корзину';
    addToCartBtn.dataset.productId = product.id;
    footer.appendChild(addToCartBtn);

    content.appendChild(footer);
    article.appendChild(content);

    return article;
  }

  // Рендер карточек
  function renderProducts(productsToRender) {
    productsGrid.innerHTML = '';

    if (productsToRender.length === 0) {
      emptyState.style.display = 'block';
      productsCount.textContent = 'Найдено товаров: 0';
      return;
    }

    emptyState.style.display = 'none';
    productsCount.textContent = 'Найдено товаров: ' + productsToRender.length;

    productsToRender.forEach(function (product) {
      const card = createProductCard(product);
      productsGrid.appendChild(card);
    });
  }

  // Фильтрация и сортировка
  function applyFiltersAndSort() {
    const searchQuery = searchInput ? searchInput.value.toLowerCase().trim() : '';
    
    let selectedCategory = 'all';
    categoryRadios.forEach(function (radio) {
      if (radio.checked) {
        selectedCategory = radio.value;
      }
    });

    const sortValue = sortSelect ? sortSelect.value : 'default';

    let filtered = products.filter(function (product) {
      const matchesSearch = product.title.toLowerCase().includes(searchQuery);
      const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });

    let sorted = [...filtered];

    switch (sortValue) {
      case 'price-asc':
        sorted.sort(function (a, b) { return a.price - b.price; });
        break;
      case 'price-desc':
        sorted.sort(function (a, b) { return b.price - a.price; });
        break;
      case 'title-asc':
        sorted.sort(function (a, b) { return a.title.localeCompare(b.title, 'ru'); });
        break;
      case 'title-desc':
        sorted.sort(function (a, b) { return b.title.localeCompare(a.title, 'ru'); });
        break;
      default:
        sorted.sort(function (a, b) { return a.id - b.id; });
    }

    renderProducts(sorted);
  }

  // Делегирование событий для кнопок "В корзину"
  productsGrid.addEventListener('click', function (event) {
    const addToCartBtn = event.target.closest('[data-product-id]');
    if (!addToCartBtn) return;
    
    const productId = parseInt(addToCartBtn.dataset.productId, 10);
    
    // Вызываем функцию из cart.js (если она есть)
    if (typeof addToCart === 'function') {
      addToCart(productId);
      
      // Визуальная обратная связь
      const originalText = addToCartBtn.textContent;
      addToCartBtn.textContent = '✓ Добавлено';
      addToCartBtn.disabled = true;
      
      setTimeout(function () {
        addToCartBtn.textContent = originalText;
        addToCartBtn.disabled = false;
      }, 1000);
    }
  });

  // Обработчики событий для поиска, фильтра, сортировки
  if (searchInput) {
    searchInput.addEventListener('input', applyFiltersAndSort);
  }

  categoryRadios.forEach(function (radio) {
    radio.addEventListener('change', applyFiltersAndSort);
  });

  if (sortSelect) {
    sortSelect.addEventListener('change', applyFiltersAndSort);
  }

  // Первичный рендер
  applyFiltersAndSort();

})();