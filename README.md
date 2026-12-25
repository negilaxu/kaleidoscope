# Kaleidoscope

A minimal browser-based kaleidoscope artwork for Prism Drift Studio. A WebGL fragment shader mirrors photographs into an animated pattern.

## Interactions

- **Move the mouse over the canvas** to adjust the pattern's scale and rotation.
- **Click the canvas** to cycle through the images.

## Project structure

```text
Kaleidoscope/
├── assets/                     # Images and local font files
│   ├── fonts/                  # Mazius Display font and its license
│   │   ├── License_OFL.txt
│   │   ├── MaziusDisplay-Extraitalic.woff2
│   │   └── MaziusDisplay-Regular.woff2
│   └── img/                    # Source photos used by the shader
│       ├── flowers.jpg
│       ├── light.jpg
│       └── trails.jpg
├── js/
│   ├── canvas.js               # Canvas sizing, animation setup, image switching
│   ├── frag.js                 # Kaleidoscope fragment shader
│   ├── glslCanvas-LICENSE.txt  # License for the bundled WebGL helper
│   └── glslcanvas.min.js       # Bundled WebGL helper library
├── index.html                 # Page content and Font Awesome Kit CDN
└── style.css                  # Layout, typography, and responsive styling
```

## Run locally

Serve the project from its root directory, then open `http://localhost:8000`:

```sh
python3 -m http.server 8000
```

The page requires WebGL. Font Awesome icons load from the configured CDN Kit and need an internet connection.

## Fictional identity

“Prism Drift Studio” is a fictional name used for this demo and is not intended to identify or represent a real person or business.

## Image credits

- `flowers.jpg` — [Annie Spratt](https://unsplash.com/@anniespratt) · [white and pink petaled flower arrangement](https://unsplash.com/photos/white-and-pink-petaled-flower-arrangement-x4YEK7o8L0c)
- `light.jpg` — [FlyD](https://unsplash.com/@flyd2069) · [green and blue abstract painting](https://unsplash.com/photos/green-and-blue-abstract-painting-b9qi_lHCD-Y)
- `trails.jpg` — [Omid Armin](https://unsplash.com/@itsomidarmin) · [blue and orange lights in black background](https://unsplash.com/photos/blue-and-orange-lights-in-black-background-5Au2MtfZWJ8)

## Third-party licenses

- The bundled glslCanvas library is MIT-licensed; see [`js/glslCanvas-LICENSE.txt`](./js/glslCanvas-LICENSE.txt).
- The bundled Mazius Display font is distributed under the SIL Open Font License; see [`assets/fonts/License_OFL.txt`](./assets/fonts/License_OFL.txt).
