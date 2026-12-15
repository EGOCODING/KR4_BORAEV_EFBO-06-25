# -*- coding: utf-8 -*-
import os

root = r"C:\Users\MSI\Desktop\Бораев_Борис_ЭФБО-06-25_КР4\kr4-js-shop"

html_index = """<!DOCTYPE html>
<html lang="ru">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>EcoShop — Главная</title>
  <link rel="stylesheet" href="css/style.css">
  <link rel="stylesheet" href="css/responsive.css">
</head>
<body>
  <a href="#main" class="skip-link">Перейти к содержимому</a>
  <header class="site-header">
    <div class="container header-inner">
      <a href="index.html" class="logo">Eco<span>Shop</span></a>
      <button type="button" class="nav-toggle" aria-label="Открыть меню" aria-expanded="false" aria-controls="main-nav">☰</button>
      <nav class="nav-menu" id="main-nav" aria-label="Основная навигация">
        <ul>
          <li><a href="index.html" aria-current="page">Главная</a></li>
          <li><a href="catalog.html">Каталог</a></li>
          <li><a href="cart.html">Корзина<span class="nav-count cart-count" hidden></span></a></li>
          <li><a href="order.html">Заказ</a></li>
          <li><a href="contacts.html">Контакты</a></li>
        </ul>
      </nav>
    </div>
  </header>
  <main id="main" tabindex="-1">
    <section class="hero">
      <div class="container">
        <h1>Экологичные гаджеты и техника</h1>
        <p>Современные устройства для дома и работы с доставкой по всей России.</p>
        <div class="hero-actions">
          <a href="catalog.html" class="btn btn-primary">Перейти в каталог</a>
          <button type="button" class="btn btn-light" data-quick-view="1">Быстрый просмотр</button>
        </div>
      </div>
    </section>
    <section class="section">
      <div class="container">
        <div class="section-title">
          <h2>Хиты продаж</h2>
        </div>
        <div class="product-grid" id="featured-grid"></div>
      </div>
    </section>
  </main>
  <footer class="site-footer">
    <div class="container footer-inner">
      <div class="footer-col">
        <h3>EcoShop</h3>
        <p>Магазин техники с доставкой по всей России.</p>
      </div>
      <div class="footer-col">
        <h3>Навигация</h3>
        <ul>
          <li><a href="catalog.html">Каталог</a></li>
          <li><a href="order.html">Заказ</a></li>
          <li><a href="contacts.html">Контакты</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h3>Разработчик</h3>
        <p>Студент<br>ЭФБО-06-25</p>
      </div>
    </div>
    <p class="footer-bottom">&copy; 2026 EcoShop. Все права защищены.</p>
  </footer>
  <script src="js/data.js"></script>
  <script src="js/main.js"></script>
  <script src="js/catalog.js"></script>
  <script src="js/cart.js"></script>
  <script src="js/modal.js"></script>
</body>
</html>
"""

html_catalog = """<!DOCTYPE html>
<html lang="ru">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Каталог — EcoShop</title>
  <link rel="stylesheet" href="css/style.css">
  <link rel="stylesheet" href="css/responsive.css">
</head>
<body>
  <a href="#main" class="skip-link">Перейти к содержимому</a>
  <header class="site-header">
    <div class="container header-inner">
      <a href="index.html" class="logo">Eco<span>Shop</span></a>
      <button type="button" class="nav-toggle" aria-label="Открыть меню" aria-expanded="false" aria-controls="main-nav">☰</button>
      <nav class="nav-menu" id="main-nav" aria-label="Основная навигация">
        <ul>
          <li><a href="index.html">Главная</a></li>
          <li><a href="catalog.html" aria-current="page">Каталог</a></li>
          <li><a href="cart.html">Корзина<span class="nav-count cart-count" hidden></span></a></li>
          <li><a href="order.html">Заказ</a></li>
          <li><a href="contacts.html">Контакты</a></li>
        </ul>
      </nav>
    </div>
  </header>
  <main id="main" tabindex="-1" class="container">
    <div class="page-header">
      <h1>Каталог</h1>
      <p id="result-info"></p>
    </div>
    <div class="controls card">
      <input type="search" class="search-input" id="search-input" placeholder="Поиск по названию...">
      <select class="select-input" id="category-filter">
        <option value="all">Все категории</option>
      </select>
      <select class="select-input" id="sort-select">
        <option value="default">Сортировка</option>
        <option value="price-asc">Сначала дешевые</option>
        <option value="price-desc">Сначала дорогие</option>
        <option value="title-asc">По названию (А-Я)</option>
      </select>
      <label class="form-check mb-0">
        <input type="checkbox" id="in-stock-only">
        <span>Только в наличии</span>
      </label>
      <button type="button" class="btn btn-ghost" id="reset-filters">Сброс</button>
    </div>
    <div class="product-grid" id="catalog-grid"></div>
    <div class="center-block card" id="empty-state" hidden>
      <span class="emoji">🔍</span>
      <h2>Ничего не найдено</h2>
      <p>Попробуйте изменить поисковый запрос.</p>
    </div>
  </main>
  <footer class="site-footer">
    <div class="container footer-inner">
      <div class="footer-col">
        <h3>EcoShop</h3>
        <p>Магазин техники с доставкой по всей России.</p>
      </div>
      <div class="footer-col">
        <h3>Навигация</h3>
        <ul>
          <li><a href="catalog.html">Каталог</a></li>
          <li><a href="order.html">Заказ</a></li>
          <li><a href="contacts.html">Контакты</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h3>Разработчик</h3>
        <p>Студент<br>ЭФБО-06-25</p>
      </div>
    </div>
    <p class="footer-bottom">&copy; 2026 EcoShop. Все права защищены.</p>
  </footer>
  <script src="js/data.js"></script>
  <script src="js/main.js"></script>
  <script src="js/catalog.js"></script>
  <script src="js/cart.js"></script>
  <script src="js/modal.js"></script>
</body>
</html>
"""

html_cart = """<!DOCTYPE html>
<html lang="ru">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Корзина — EcoShop</title>
  <link rel="stylesheet" href="css/style.css">
  <link rel="stylesheet" href="css/responsive.css">
</head>
<body>
  <a href="#main" class="skip-link">Перейти к содержимому</a>
  <header class="site-header">
    <div class="container header-inner">
      <a href="index.html" class="logo">Eco<span>Shop</span></a>
      <button type="button" class="nav-toggle" aria-label="Открыть меню" aria-expanded="false" aria-controls="main-nav">☰</button>
      <nav class="nav-menu" id="main-nav" aria-label="Основная навигация">
        <ul>
          <li><a href="index.html">Главная</a></li>
          <li><a href="catalog.html">Каталог</a></li>
          <li><a href="cart.html" aria-current="page">Корзина<span class="nav-count cart-count" hidden></span></a></li>
          <li><a href="order.html">Заказ</a></li>
          <li><a href="contacts.html">Контакты</a></li>
        </ul>
      </nav>
    </div>
  </header>
  <main id="main" tabindex="-1" class="container">
    <div class="page-header">
      <h1>Корзина</h1>
      <p>Выбранные товары</p>
    </div>
    <div class="alert alert-success" id="cart-message" hidden role="status"></div>
    <div id="cart-content" hidden>
      <div class="table-wrapper">
        <product-table class="product-table">
          <!-- таблица -->
        </product-table>
        <table class="product-table">
          <thead>
            <tr>
              <th>Товар</th>
              <th class="num">Цена</th>
              <th class="num">Количество</th>
              <th class="num">Сумма</th>
              <th class="num"></th>
            </tr>
          </thead>
          <tbody id="cart-body"></tbody>
        </table>
      </div>
      <div class="card mt-2" style="padding:20px;">
        <div style="display:flex;justify-content:space-between;padding:8px 0;">
          <span>Товаров в корзине:</span>
          <span><b id="cart-count">0</b></span>
        </div>
        <div style="display:flex;justify-content:space-between;padding:8px 0;font-size:18px;font-weight:700;">
          <span>Итого:</span>
          <span id="cart-total">0 ₽</span>
        </div>
        <div style="display:flex;gap:8px;margin-top:16px;">
          <button type="button" class="btn btn-primary" id="checkout">Оформить заказ</button>
          <button type="button" class="btn btn-light" id="clear-cart">Очистить</button>
        </div>
      </div>
    </div>
    <div class="center-block card" id="cart-empty">
      <span class="emoji">🛒</span>
      <h2>Корзина пуста</h2>
      <p>Добавьте товары из каталога.</p>
      <a href="catalog.html" class="btn btn-primary">Перейти в каталог</a>
    </div>
  </main>
  <footer class="site-footer">
    <div class="container footer-inner">
      <div class="footer-col">
        <h3>EcoShop</h3>
        <p>Магазин техники с доставкой.</p>
      </div>
      <div class="footer-col">
        <h3>Навигация</h3>
        <ul>
          <li><a href="catalog.html">Каталог</a></li>
          <li><a href="order.html">Заказ</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h3>Разработчик</h3>
        <p>Студент<br>ЭФБО-06-25</p>
      </div>
    </div>
    <p class="footer-bottom">&copy; 2026 EcoShop.</p>
  </footer>
  <script src="js/data.js"></script>
  <script src="js/main.js"></script>
  <script src="js/cart.js"></script>
</body>
</html>
"""

html_order = """<!DOCTYPE html>
<html lang="ru">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Заказ — EcoShop</title>
  <link rel="stylesheet" href="css/style.css">
  <link rel="stylesheet" href="css/responsive.css">
</head>
<body>
  <a href="#main" class="skip-link">Перейти к содержимому</a>
  <header class="site-header">
    <div class="container header-inner">
      <a href="index.html" class="logo">Eco<span>Shop</span></a>
      <button type="button" class="nav-toggle" aria-label="Открыть меню" aria-expanded="false" aria-controls="main-nav">☰</button>
      <nav class="nav-menu" id="main-nav" aria-label="Основная навигация">
        <ul>
          <li><a href="index.html">Главная</a></li>
          <li><a href="catalog.html">Каталог</a></li>
          <li><a href="cart.html">Корзина<span class="nav-count cart-count" hidden></span></a></li>
          <li><a href="order.html" aria-current="page">Заказ</a></li>
          <li><a href="contacts.html">Контакты</a></li>
        </ul>
      </nav>
    </div>
  </header>
  <main id="main" tabindex="-1" class="container">
    <div class="page-header">
      <h1>Оформление заказа</h1>
      <p>Заполните форму для связи</p>
    </div>
    <div class="alert alert-success" id="order-success" hidden tabindex="-1" role="status">
      <strong>Спасибо!</strong> Заявка отправлена. Мы скоро свяжемся с вами.
    </div>
    <form id="order-form" class="form-card" novalidate>
      <div class="form-row">
        <div class="form-field">
          <label for="name">Имя *</label>
          <input type="text" id="name" name="name" autocomplete="name" placeholder="Иван">
          <span class="error"></span>
        </div>
        <div class="form-field">
          <label for="phone">Телефон *</label>
          <input type="tel" id="phone" name="phone" autocomplete="tel" placeholder="+7 999 000-00-00">
          <span class="error"></span>
        </div>
      </div>
      <div class="form-field">
        <label for="email">E-mail *</label>
        <input type="email" id="email" name="email" autocomplete="email" placeholder="mail@example.com">
        <span class="error"></span>
      </div>
      <div class="form-field">
        <label for="city">Город</label>
        <input type="text" id="city" name="city" placeholder="Москва">
      </div>
      <div class="form-field">
        <label for="comment">Комментарий</label>
        <textarea id="comment" name="comment" rows="3" placeholder="Пожелания к заказу"></textarea>
      </div>
      <div class="form-check">
        <input type="checkbox" id="agree" name="agree">
        <label for="agree">Согласен на обработку персональных данных</label>
      </div>
      <button type="submit" class="btn btn-primary btn-block">Отправить заявку</button>
    </form>
  </main>
  <footer class="site-footer">
    <div class="container footer-inner">
      <div class="footer-col">
        <h3>EcoShop</h3>
        <p>Магазин техники.</p>
      </div>
      <div class="footer-col">
        <h3>Навигация</h3>
        <ul>
          <li><a href="catalog.html">Каталог</a></li>
          <li><a href="order.html">Заказ</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h3>Разработчик</h3>
        <p>Студент<br>ЭФБО-06-25</p>
      </div>
    </div>
    <p class="footer-bottom">&copy; 2026 EcoShop.</p>
  </footer>
  <script src="js/data.js"></script>
  <script src="js/main.js"></script>
  <script src="js/cart.js"></script>
  <script src="js/validation.js"></script>
</body>
</html>
"""

html_product = """<!DOCTYPE html>
<html lang="ru">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Товар — EcoShop</title>
  <link rel="stylesheet" href="css/style.css">
  <link rel="stylesheet" href="css/responsive.css">
</head>
<body>
  <a href="#main" class="skip-link">Перейти к содержимому</a>
  <header class="site-header">
    <div class="container header-inner">
      <a href="index.html" class="logo">Eco<span>Shop</span></a>
      <button type="button" class="nav-toggle" aria-label="Открыть меню" aria-expanded="false" aria-controls="main-nav">☰</button>
      <nav class="nav-menu" id="main-nav" aria-label="Основная навигация">
        <ul>
          <li><a href="index.html">Главная</a></li>
          <li><a href="catalog.html">Каталог</a></li>
          <li><a href="cart.html">Корзина<span class="nav-count cart-count" hidden></span></a></li>
          <li><a href="order.html">Заказ</a></li>
          <li><a href="contacts.html">Контакты</a></li>
        </ul>
      </nav>
    </div>
  </header>
  <main id="main" tabindex="-1" class="container">
    <div id="product-detail"></div>
  </main>
  <footer class="site-footer">
    <div class="container footer-inner">
      <div class="footer-col">
        <h3>EcoShop</h3>
        <p>Магазин техники.</p>
      </div>
      <div class="footer-col">
        <h3>Навигация</h3>
        <ul>
          <li><a href="catalog.html">Каталог</a></li>
          <li><a href="order.html">Заказ</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h3>Разработчик</h3>
        <p>Студент<br>ЭФБО-06-25</p>
      </div>
    </div>
    <p class="footer-bottom">&copy; 2026 EcoShop.</p>
  </footer>
  <script src="js/data.js"></script>
  <script src="js/main.js"></script>
  <script src="js/product.js"></script>
  <script src="js/cart.js"></script>
  <script src="js/modal.js"></script>
</body>
</html>
"""

html_contacts = """<!DOCTYPE html>
<html lang="ru">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Контакты — EcoShop</title>
  <link rel="stylesheet" href="css/style.css">
  <link rel="stylesheet" href="css/responsive.css">
</head>
<body>
  <a href="#main" class="skip-link">Перейти к содержимому</a>
  <header class="site-header">
    <div class="container header-inner">
      <a href="index.html" class="logo">Eco<span>Shop</span></a>
      <button type="button" class="nav-toggle" aria-label="Открыть меню" aria-expanded="false" aria-controls="main-nav">☰</button>
      <nav class="nav-menu" id="main-nav" aria-label="Основная навигация">
        <ul>
          <li><a href="index.html">Главная</a></li>
          <li><a href="catalog.html">Каталог</a></li>
          <li><a href="cart.html">Корзина<span class="nav-count cart-count" hidden></span></a></li>
          <li><a href="order.html">Заказ</a></li>
          <li><a href="contacts.html" aria-current="page">Контакты</a></li>
        </ul>
      </nav>
    </div>
  </header>
  <main id="main" tabindex="-1" class="container">
    <div class="page-header">
      <h1>Контакты</h1>
      <p>Свяжитесь с нами удобным способом</p>
    </div>
    <div class="features-grid" style="margin-bottom:32px;">
      <article class="card">
        <div class="card-body">
          <h3 class="card-title">Телефон</h3>
          <p class="card-text"><a href="tel:+78001234567">+7 (800) 123-45-67</a></p>
        </div>
      </article>
      <article class="card">
        <div class="card-body">
          <h3 class="card-title">E-mail</h3>
          <p class="card-text"><a href="mailto:info@ecoshop.ru">info@ecoshop.ru</a></p>
        </div>
      </article>
      <article class="card">
        <div class="card-body">
          <h3 class="card-title">Адрес</h3>
          <p class="card-text">Москва, ул. Экологическая, 15</p>
        </div>
      </article>
    </div>
  </main>
  <footer class="site-footer">
    <div class="container footer-inner">
      <div class="footer-col">
        <h3>EcoShop</h3>
        <p>Магазин техники.</p>
      </div>
      <div class="footer-col">
        <h3>Навигация</h3>
        <ul>
          <li><a href="catalog.html">Каталог</a></li>
          <li><a href="order.html">Заказ</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h3>Разработчик</h3>
        <p>Студент<br>ЭФБО-06-25</p>
      </div>
    </div>
    <p class="footer-bottom">&copy; 2026 EcoShop.</p>
  </footer>
  <script src="js/data.js"></script>
  <script src="js/main.js"></script>
  <script src="js/cart.js"></script>
</body>
</html>
"""

open(os.path.join(root, "index.html"), "w", encoding="utf-8").write(html_index)
open(os.path.join(root, "catalog.html"), "w", encoding="utf-8").write(html_catalog)
open(os.path.join(root, "cart.html"), "w", encoding="utf-8").write(html_cart)
open(os.path.join(root, "order.html"), "w", encoding="utf-8").write(html_order)
open(os.path.join(root, "product.html"), "w", encoding="utf-8").write(html_product)
open(os.path.join(root, "contacts.html"), "w", encoding="utf-8").write(html_contacts)

print("ALL HTML RE-CREATED CLEANLY IN UTF-8")
