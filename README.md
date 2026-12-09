# GetBloxdSkin
![Made with JavaScript](https://img.shields.io/badge/Made%20with-JavaScript-000000?style=plastic&logo=javascript&logoColor=F7DF1E)
![License: MIT](https://img.shields.io/badge/license-MIT-blue?style=plastic)

Бесплатный API, предоставляющий доступ к скинам игроков из браузерной игры **Bloxd.io**. С помощью этого API вы можете получать и использовать скины игроков в своих проектах.

## Возможности
Наш API позволяет:
* Получить JSON-конфигурацию скина игрока;
* Создать развертку (текстуру) скина для 3D-модели;
* Сгенерировать готовое изображение лица (головы) игрока.

### Пример JSON-ответа
```json
{
  "name": "YT__ERR0R9999K__YT",
  "nameColour": "default",
  "cosmetics": {
    "skin": "skin_0_20",
    "hat": "hat_none",
    "head": "head_9_2",
    "eyebrows": "eyebrows_2_2",
    "eyes": "eyes_0_0",
    "back": "back_none",
    "body": "body_4_3",
    "legs": "legs_1_1",
    "shoes": "shoes_0_0",
    "cape": "none"
  }
}
```

### Примеры изображений
* **Текстура игрока (Raw):**  
  ![Player Texture](photo/player_texture.png "Player Texture")
* **Изображение лица игрока (Base64):**  
  ![Player Picture](photo/player_picture.png "Player Picture")

---

## Как использовать

### 1. Подключение библиотеки
Добавьте тег `<script>` в `<head>` вашего HTML-документа:
```html
<script src="https://bloxdskin-source.github.io/BloxdSkinGet/GetBloxdSkin.js"></script>
```

Или подключите скрипт динамически через JavaScript:
```javascript
const script = document.createElement('script');
script.src = 'https://bloxdskin-source.github.io/BloxdSkinGet/GetBloxdSkin.js';
document.head.appendChild(script);
```

### 2. Примеры вызовов функций

**Получение конфигурации скина (JSON):**
```javascript
/**
 * GetBloxdSkin.getSkin(nickName, callback) — получает конфигурацию скина игрока.
 * @param {string} nickName - Никнейм игрока.
 * @param {function} callback - Функция обратного вызова с результатом от API.
 */
GetBloxdSkin.getSkin('YT__ERR0R9999K__YT', data => {
  console.log(data);
});
```

**Создание текстуры для 3D-модели:**
```javascript
/**
 * GetBloxdSkin.getSkinRaw(nickName, callback) — создает текстуру для 3D-модели скина.
 * @param {string} nickName - Никнейм игрока.
 * @param {function} callback - Функция обратного вызова, принимающая текстуру.
 */
GetBloxdSkin.getSkinRaw('YT__ERR0R9999K__YT', texture => {
  document.querySelector('img').src = texture;
});
```

**Получение готового изображения лица:**
```javascript
/**
 * GetBloxdSkin.getSkinBase64(nickName, callback) — возвращает готовое изображение лица игрока в формате Base64.
 * @param {string} nickName - Никнейм игрока.
 * @param {function} callback - Функция обратного вызова, принимающая изображение.
 */
GetBloxdSkin.getSkinBase64('YT__ERR0R9999K__YT', picture => {
  document.querySelector('img').src = picture;
});
```

---

## Использование кода
Перед использованием кода ознакомьтесь с условиями лицензии: проект распространяется под лицензией [MIT](LICENSE).

## Авторы (Credits)
* **ERR0R9999K** — разработчик / владелец
* **FREERANKSCLIENT©** — совладелец
