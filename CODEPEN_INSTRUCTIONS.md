# 🎯 Як завантажити демо на CodePen

## 📋 Інструкції для CodePen:

### 1. **Відкрийте [CodePen.io](https://codepen.io)**

### 2. **Створіть новий Pen**

### 3. **Скопіюйте код з файлу `codepen-demo.html`**
- HTML: Скопіюйте весь код між `<body>` тегами
- CSS: Скопіюйте стилі з `<style>` тегу  
- JS: Скопіюйте весь JavaScript код з `<script>` тегу

### 4. **Налаштування в CodePen:**

#### HTML секція:
```html
<!-- Navigation -->
<nav class="bg-white shadow-md p-4">
    <!-- ... решта HTML коду ... -->
</nav>
```

#### CSS секція:
```css
.logoText {
    font-size: 32px;
    background: linear-gradient(to right, #3ec788 0%, #00db25 100%);
    /* ... решта CSS коду ... */
}
```

#### JS секція:
```javascript
// Mock Data
const mockProducts = [
    // ... весь JavaScript код ...
];
```

### 5. **Додайте Tailwind CSS:**
- У налаштуваннях CSS додайте:
```
https://cdn.tailwindcss.com
```

## ✨ Функціонал демо:

- ✅ **Перегляд товарів** з цінами та знижками
- ✅ **Додавання в кошик** з лічильником
- ✅ **Обране** (favorites) з localStorage
- ✅ **Кошик** з можливістю змінювати кількість
- ✅ **Адаптивний дизайн** для мобільних пристроїв
- ✅ **Анімації** та hover ефекти

## 🚀 Альтернативи для повного проекту:

### **Рекомендовано:**
1. **Vercel** - `vercel deploy`
2. **Netlify** - Перетягніть папку проекту
3. **Railway** - Підключіть GitHub репозиторій

### **Для професійного хостингу:**
- **AWS Amplify**
- **Google Cloud Run**
- **Heroku**

## 📝 Примітка:
Ця демо версія показує тільки UI без:
- Sanity CMS інтеграції
- Stripe платежів  
- Next.js серверних функцій
- API маршрутів

Для повноцінного проекту використовуйте Vercel або Netlify! 🚀
