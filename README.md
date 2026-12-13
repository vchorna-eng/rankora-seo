# Rankora — SEO & Digital Marketing Agency

Навчальний вебпроєкт: сайт умовного агентства з SEO-просування, Link Building, технічного аудиту та контент-маркетингу.

**Виконавці:** Чорна Вікторія та Яресько Філіпп, група КІ-41, 3 курс.

## Структура

```text
rankora-seo/
├── index.html
├── services.html
├── cases.html
├── about.html
├── contacts.html
├── images/
│   ├── logo.svg
│   ├── favicon.svg
│   └── growth.svg
├── css/
│   ├── style.css
│   ├── base.css
│   ├── layout.css
│   └── components.css
├── js/
│   └── main.js
└── README.md
```

## Запуск
Відкрийте `index.html` у браузері. Усі сторінки пов’язані локальною навігацією. Встановлювати залежності не потрібно.

## Поточна версія
HTML5, CSS3, SVG, адаптивне оформлення. `style.css` підключає три модулі через `@import`: `base.css` — кольори й типографіка, `layout.css` — Grid, Flexbox та медіазапити (900 і 680 px), `components.css` — меню, картки, таблиці й форми. Мобільне меню використовує `details`/`summary` без JavaScript. Контактна форма перевіряє required, minlength та type=email, а CSS показує помилки для некоректних непорожніх полів. Дані не надсилаються: поля не мають name. Калькулятор демонстраційний, JavaScript-логіку ще не підключено. Кейси і контактна адреса умовні; конфіденційна інформація не використовується.
