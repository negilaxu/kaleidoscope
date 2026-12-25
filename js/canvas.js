const canvas = document.querySelector("div.canvas-holder canvas");
const canvasShiftX = 100;
canvas.style.setProperty("--canvas-shift-x", `${canvasShiftX}px`);
const sandbox = new GlslCanvas(canvas);

const calcSize = function () {
  const ww = window.innerWidth;
  const wh = window.innerHeight;
  const dpi = window.devicePixelRatio;

  const size = Math.max(wh, ww);
  const width = size + canvasShiftX * 2;
  canvas.width = width * dpi;
  canvas.height = size * dpi;
  canvas.style.width = width + "px";
  canvas.style.height = size + "px";
};

calcSize();

window.addEventListener("resize", () => calcSize());

sandbox.load(frag);

const images = [
  "./assets/img/trails.jpg",
  "./assets/img/flowers.jpg",
  "./assets/img/light.jpg",
];

let current = 0;

canvas.addEventListener("click", () => {
  current += 1;
  if (current >= images.length) {
    current = 0;
  }
  sandbox.setUniform("image", images[current]);
});

sandbox.setUniform("image", images[current]);
