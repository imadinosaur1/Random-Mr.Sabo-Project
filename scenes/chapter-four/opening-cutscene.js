import { drawDimmesdale } from "../../components/sprite.js";

export function createChapterFourOpening(canvas) {
  let active = false;
  let finished = false;
  let advanceRequested = false;

  function removeListeners() {
    window.removeEventListener("keydown", handleKeyDown);
    canvas.removeEventListener("pointerdown", handlePointerDown);
  }

  function handleKeyDown(event) {
    if (!active || event.repeat) return;

    if (["Enter", " ", "ArrowRight"].includes(event.key)) {
      event.preventDefault();
      advanceRequested = true;
    }
  }

  function handlePointerDown() {
    if (active) advanceRequested = true;
  }

  function start() {
    active = true;
    finished = false;
    advanceRequested = false;

    window.addEventListener("keydown", handleKeyDown);
    canvas.addEventListener("pointerdown", handlePointerDown);
  }

  function update() {
    if (!active || !advanceRequested) return;

    active = false;
    finished = true;
    removeListeners();
  }

  function draw(ctx, time) {
    ctx.clearRect(0, 0, 320, 180);

    // Dimmesdale's study
    ctx.fillStyle = "#20282a";
    ctx.fillRect(0, 0, 320, 180);

    ctx.fillStyle = "#514633";
    ctx.fillRect(0, 112, 320, 68);

    // Window
    ctx.fillStyle = "#111923";
    ctx.fillRect(24, 20, 68, 58);
    ctx.fillStyle = "#485d61";
    ctx.fillRect(29, 25, 58, 48);
    ctx.fillStyle = "#302820";
    ctx.fillRect(56, 25, 4, 48);
    ctx.fillRect(29, 47, 58, 4);

    // Writing desk, sermon, and candle
    ctx.fillStyle = "#493a2c";
    ctx.fillRect(176, 91, 112, 7);
    ctx.fillRect(183, 98, 6, 24);
    ctx.fillRect(273, 98, 6, 24);

    ctx.fillStyle = "#d8cba9";
    ctx.fillRect(211, 80, 36, 9);

    ctx.fillStyle = "#d4a64e";
    ctx.fillRect(267, 69, 5, 22);
    ctx.fillRect(268, 63, 3, 6);

    // Dimmesdale writes at the desk
    drawDimmesdale(ctx, {
      x: 153,
      y: 105,
      moving: false,
      facing: "right"
    }, time);

    ctx.fillStyle = "rgba(12, 14, 17, 0.92)";
    ctx.fillRect(12, 126, 296, 48);

    ctx.textAlign = "left";
    ctx.textBaseline = "top";
    ctx.fillStyle = "#d45b50";
    ctx.font = "bold 8px monospace";
    ctx.fillText("NARRATOR", 20, 132);

    ctx.fillStyle = "#fff2d2";
    ctx.font = "8px monospace";
    ctx.fillText("Before Election Day, Dimmesdale writes his sermon.", 20, 146);
    ctx.fillText("Years of hidden suffering weigh on him.", 20, 157);

    ctx.fillStyle = "#bdb49b";
    ctx.font = "7px monospace";
    ctx.fillText("ENTER / CLICK: CONTINUE", 20, 168);
  }

  return {
    start,
    update,
    draw,
    get finished() {
      return finished;
    }
  };
}