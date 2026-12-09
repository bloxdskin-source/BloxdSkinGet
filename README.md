# GetBloxdSkin
![Made with JavaScript](https://img.shields.io/badge/Made%20with-JavaScript-000000?style=plastic&logo=javascript&logoColor=F7DF1E)
![License: MIT](https://img.shields.io/badge/license-MIT-blue?style=plastic)

A free API that provides access to player skins from the browser game **Bloxd.io**. With this API, you can retrieve and use player skins in your own projects.

## Features
Our API allows you to:
* Get the JSON configuration of a player's skin;
* Create a UV map (texture) of a skin for a 3D model;
* Generate a ready-to-use image of a player's face (head).

### Example JSON Response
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

### Example Images
* **Player Texture (Raw):**  
  ![Player Texture](photo/player_texture.png "Player Texture")
* **Player Face Image (Base64):**  
  ![Player Picture](photo/player_picture.png "Player Picture")

---

## How to Use

### 1. Include the Library
Add the `<script>` tag to the `<head>` of your HTML document:
```html
<script src="https://bloxdskin-source.github.io/BloxdSkinGet/GetBloxdSkin.js"></script>
```

Or load the script dynamically via JavaScript:
```javascript
const script = document.createElement('script');
script.src = 'https://bloxdskin-source.github.io/BloxdSkinGet/GetBloxdSkin.js';
document.head.appendChild(script);
```

### 2. Function Call Examples

**Get skin configuration (JSON):**
```javascript
/**
 * GetBloxdSkin.getSkin(nickName, callback) — gets the player's skin configuration.
 * @param {string} nickName - The player's nickname.
 * @param {function} callback - Callback function with the API result.
 */
GetBloxdSkin.getSkin('YT__ERR0R9999K__YT', data => {
  console.log(data);
});
```

**Create a texture for a 3D model:**
```javascript
/**
 * GetBloxdSkin.getSkinRaw(nickName, callback) — creates a texture for a 3D skin model.
 * @param {string} nickName - The player's nickname.
 * @param {function} callback - Callback function that receives the texture.
 */
GetBloxdSkin.getSkinRaw('YT__ERR0R9999K__YT', texture => {
  document.querySelector('img').src = texture;
});
```

**Get a ready-to-use face image:**
```javascript
/**
 * GetBloxdSkin.getSkinBase64(nickName, callback) — returns a ready-to-use image of the player's face in Base64 format.
 * @param {string} nickName - The player's nickname.
 * @param {function} callback - Callback function that receives the image.
 */
GetBloxdSkin.getSkinBase64('YT__ERR0R9999K__YT', picture => {
  document.querySelector('img').src = picture;
});
```

---

## Code Usage
Before using the code, please review the license terms: the project is distributed under the [MIT](LICENSE) license.

## Credits
* **ERR0R9999K** — Developer / Owner
* **FREERANKSCLIENT©** — Co-owner
