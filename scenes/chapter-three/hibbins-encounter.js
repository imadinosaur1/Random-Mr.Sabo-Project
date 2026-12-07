import { drawDimmesdale } from "../../components/sprite.js";

export function createHibbinsEncounter(canvas) {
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

    ctx.fillStyle = "#555d4c";
    ctx.fillRect(0, 0, 320, 180);

    // Town lane
    ctx.fillStyle = "#806848";
    ctx.fillRect(0, 110, 320, 70);

    // Mistress Hibbins
    ctx.fillStyle = "#191d20";
    ctx.fillRect(89, 72, 22, 14);
    ctx.fillRect(94, 81, 12, 10);
    ctx.fillStyle = "#c99a70";
    ctx.fillRect(96, 83, 8, 8);
    ctx.fillStyle = "#34343b";
    ctx.fillRect(91, 91, 18, 24);

    // Dimmesdale
    drawDimmesdale(ctx, {
      x: 211,
      y: 103,
      moving: false,
      facing: "left"
    }, time);

    ctx.fillStyle = "rgba(12, 14, 17, 0.93)";
    ctx.fillRect(12, 119, 296, 57);

    ctx.textAlign = "left";
    ctx.textBaseline = "top";
    ctx.fillStyle = "#d45b50";
    ctx.font = "bold 8px monospace";
    ctx.fillText("MISTRESS HIBBINS", 20, 126);

    ctx.fillStyle = "#fff2d2";
    ctx.font = "8px monospace";
    ctx.fillText("You have been in the forest, Reverend.", 20, 141);
    ctx.fillText("The Black Man has many friends among the trees.", 20, 152);

    ctx.fillStyle = "#bdb49b";
    ctx.font = "7px monospace";
    ctx.fillText("ENTER / CLICK: CONTINUE", 20, 166);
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