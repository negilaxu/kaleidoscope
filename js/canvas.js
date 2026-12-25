const canvas = document.querySelector("div.canvas-holder canvas");
const sandbox = new GlslCanvas(canvas);

const calcSize = function () {
  let ww = window.innerWidth;
  let wh = window.innerHeight;
  let dpi = window.devicePixelRatio;

  let size = Math.max(wh, ww);
  canvas.width = size * dpi;
  canvas.height = size * dpi;
  canvas.style.width = size + "px";
  canvas.style.height = size + "px";
};

calcSize();

window.addEventListener("resize", () => calcSize());

sandbox.load(frag);
sandbox.setUniform("image", "./assets/img/trails.jpg");
