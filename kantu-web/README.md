# 🌿 KANTU — Comunicación con pictogramas para TEA

App web progresiva (PWA) para mejorar la comunicación de niños con Trastorno del Espectro Autista mediante pictogramas interactivos con audio.

## 🌐 Ver en vivo

👉 **[https://TU_USUARIO.github.io/PROYECTO-TEA](https://TU_USUARIO.github.io/PROYECTO-TEA)**

---

## 📱 Funcionalidades

- 🖼️ Grid de pictogramas con imágenes reales del diseño Figma
- 🏷️ Filtro por categorías (Alimentos, Personas, Lugares, Apoyos)
- 🔍 Buscador de pictogramas
- 📋 Pizarra de construcción de frases
- 🔊 Reproducción de audio con texto a voz (TTS nativo del navegador)
- 💾 Guardar y cargar tableros de frases
- 🔒 Panel de configuración protegido con PIN (defecto: **1234**)
- ⭐ Añadir pictogramas personalizados (con imagen de tu galería)
- 📱 Instalable como app en el teléfono (PWA)

---

## 🗂️ Estructura del proyecto

```
kantu-web/
├── index.html        # App completa (HTML semántico)
├── manifest.json     # Configuración PWA
├── css/
│   └── styles.css    # Todos los estilos (tokens del Figma)
└── js/
    ├── data.js       # Pictogramas y categorías
    └── app.js        # Lógica completa de la aplicación
```

**Solo 4 archivos. Sin frameworks. Sin instalación.**

---

## 🚀 Cómo activar GitHub Pages

1. Sube estos archivos a tu repositorio en GitHub
2. Ve a **Settings → Pages**
3. En **Source** selecciona: `Deploy from a branch`
4. En **Branch** selecciona: `main` / `(root)`
5. Clic en **Save**
6. En 1-2 minutos tu app estará en:
   `https://TU_USUARIO.github.io/NOMBRE_REPOSITORIO`

---

## 🎨 Diseño

Todos los colores, tipografías y dimensiones fueron extraídos directamente del prototipo **PROYECTO-TEA** en Figma:

| Token | Valor | Uso |
|---|---|---|
| Teal principal | `#59C8B9` | Botones, bordes activos, Kantu |
| Fondo oscuro | `#000B15` | Tab bar, pantalla PIN |
| Surface | `#F9F9F9` | Fondo de tarjetas |
| Label | `#D9D9D9` | Etiquetas de pictogramas |

---

## 🔒 PIN de administrador

El PIN por defecto es **1234**. Puedes cambiarlo desde Ajustes → Seguridad.

---

## 📦 Sin dependencias

Este proyecto usa **HTML + CSS + JavaScript puro**. No requiere:
- ❌ Node.js
- ❌ npm install
- ❌ Webpack / Vite / Babel
- ❌ React / Vue / Angular

Solo abre `index.html` en un navegador y funciona.

---

## 👩‍👦 Hecho con ❤️ para niños con TEA en Bolivia
