// ========================================
// ВАЛИДАЦИЯ ФОРМЫ ЗАКАЗА (order.html)
// ========================================

(function () {
  'use strict';

  // Находим форму
  const orderForm = document.querySelector('.order-form');
  if (!orderForm) {
    return; // Мы не на странице заказа
  }

  // Словарь ошибок
  const errorMessages = {
    name: 'Введите ваше имя (минимум 2 символа)',
    email: 'Введите корректный e-mail (например, example@mail.com)',
    phone: 'Введите номер телефона (например, +7 (999) 000-00-00)',
    topic: 'Выберите тему обращения',
    consent: 'Необходимо дать согласие на обработку данных'
  };

  // Регулярные выражения
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const phoneRegex = /^[\d\s\+\-\(\)]{10,}$/;

  // Функция создания элемента ошибки
  function createErrorElement(message) {
    const error = document.createElement('p');
    error.classList.add('order-form__error');
    error.textContent = message;
    error.style.cssText = 'color: var(--color-accent); font-size: var(--font-size-sm); margin-top: 4px; margin-bottom: 0;';
    return error;
  }

  // Функция создания элемента успеха
  function createSuccessElement(message) {
    const success = document.createElement('div');
    success.classList.add('order-form__success');
    success.style.cssText = 'background: #d1fae5; border: 1px solid #10b981; color: #065f46; padding: 16px; border-radius: var(--border-radius); margin-top: 16px; text-align: center;';
    success.textContent = message;
    return success;
  }

  // Функция очистки ошибок у поля
  function clearFieldError(group) {
    const existingError = group.querySelector('.order-form__error');
    if (existingError) {
      existingError.remove();
    }
    const input = group.querySelector('input, select, textarea');
    if (input) {
      input.style.borderColor = '';
    }
  }

  // Функция показа ошибки у поля
  function showFieldError(group, message) {
    clearFieldError(group);
    const input = group.querySelector('input, select, textarea');
    if (input) {
      input.style.borderColor = 'var(--color-accent)';
    }
    const error = createErrorElement(message);
    group.appendChild(error);
  }

  // Валидация одного поля
  function validateField(name, value) {
    switch (name) {
      case 'name':
        return value.trim().length >= 2;
      case 'email':
        return emailRegex.test(value.trim());
      case 'phone':
        return phoneRegex.test(value.trim());
      case 'topic':
        return value !== '';
      case 'consent':
        return value === true;
      default:
        return true;
    }
  }

  // Основная валидация формы
  function validateForm(event) {
    event.preventDefault(); // Предотвращаем отправку формы

    const formData = new FormData(orderForm);
    const name = formData.get('name') || '';
    const email = formData.get('email') || '';
    const phone = formData.get('phone') || '';
    const topic = formData.get('topic') || '';
    const consent = formData.get('consent') === 'on';

    let isValid = true;

    // Находим группы полей
    const groups = orderForm.querySelectorAll('.order-form__group');
    groups.forEach(function (group) {
      clearFieldError(group);
    });

    // Валидация имени
    const nameGroup = orderForm.querySelector('#name')?.closest('.order-form__group');
    if (!validateField('name', name) && nameGroup) {
      showFieldError(nameGroup, errorMessages.name);
      isValid = false;
    }

    // Валидация email
    const emailGroup = orderForm.querySelector('#email')?.closest('.order-form__group');
    if (!validateField('email', email) && emailGroup) {
      showFieldError(emailGroup, errorMessages.email);
      isValid = false;
    }

    // Валидация телефона
    const phoneGroup = orderForm.querySelector('#phone')?.closest('.order-form__group');
    if (!validateField('phone', phone) && phoneGroup) {
      showFieldError(phoneGroup, errorMessages.phone);
      isValid = false;
    }

    // Валидация темы
    const topicGroup = orderForm.querySelector('#topic')?.closest('.order-form__group');
    if (!validateField('topic', topic) && topicGroup) {
      showFieldError(topicGroup, errorMessages.topic);
      isValid = false;
    }

    // Валидация согласия
    const consentGroup = orderForm.querySelector('#consent')?.closest('.order-form__group');
    if (!validateField('consent', consent) && consentGroup) {
      showFieldError(consentGroup, errorMessages.consent);
      isValid = false;
    }

    // Если всё валидно — имитируем отправку
    if (isValid) {
      // Удаляем старые сообщения об успехе
      const oldSuccess = orderForm.querySelector('.order-form__success');
      if (oldSuccess) {
        oldSuccess.remove();
      }

      // Показываем сообщение об успехе
      const successMessage = createSuccessElement(
        '✓ Заявка успешно отправлена! Менеджер свяжется с вами в течение 15 минут.'
      );
      orderForm.appendChild(successMessage);

      // Очищаем форму
      orderForm.reset();

      // Убираем сообщение через 5 секунд
      setTimeout(function () {
        if (successMessage.parentNode) {
          successMessage.remove();
        }
      }, 5000);
    }
  }

  // Валидация в реальном времени (при потере фокуса)
  function handleFieldBlur(event) {
    const field = event.target;
    const name = field.name;
    const value = field.type === 'checkbox' ? field.checked : field.value;
    const group = field.closest('.order-form__group');

    if (!group) return;

    // Проверяем только если поле уже было тронуто
    if (field.dataset.touched === 'true') {
      if (!validateField(name, value)) {
        showFieldError(group, errorMessages[name]);
      } else {
        clearFieldError(group);
      }
    }
  }

  function handleFieldInput(event) {
    const field = event.target;
    field.dataset.touched = 'true';
  }

  // Подключаем обработчики
  orderForm.addEventListener('submit', validateForm);

  const fields = orderForm.querySelectorAll('input, select, textarea');
  fields.forEach(function (field) {
    field.addEventListener('blur', handleFieldBlur);
    field.addEventListener('input', handleFieldInput);
  });

})();