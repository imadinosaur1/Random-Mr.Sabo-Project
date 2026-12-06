import {
  drawHester,
  drawDimmesdale
} from "../../components/sprite.js";

export function createChapterThreeTransition(canvas) {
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

    advanceRequested = false;
    active = false;
    finished = true;
    removeListeners();
  }

  function drawPearl(ctx, x, y) {
    ctx.fillStyle = "#70482f";
    ctx.fillRect(x - 5, y - 15, 10, 8);

    ctx.fillStyle = "#d5a77e";
    ctx.fillRect(x - 4, y - 11, 8, 7);

    ctx.fillStyle = "#a52f3b";
    ctx.fillRect(x - 6, y - 4, 12, 14);
  }

  function drawChillingworth(ctx, x, y) {
    ctx.fillStyle = "#9a9584";
    ctx.fillRect(x - 5, y - 18, 10, 5);

    ctx.fillStyle = "#d5a77e";
    ctx.fillRect(x - 3, y - 13, 6, 7);

    ctx.fillStyle = "#39352f";
    ctx.fillRect(x - 6, y - 6, 12, 16);
  }

  function drawPerson(drawFunction, ctx, x, y, scale, time = 0) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);
    ctx.translate(-x, -y);

    drawFunction(ctx, {
      x,
      y,
      moving: false,
      facing: "down"
    }, time);

    ctx.restore();
  }

  function draw(ctx, time = 0) {
    ctx.clearRect(0, 0, 320, 180);

    // Forest at dusk
    ctx.fillStyle = "#18251f";
    ctx.fillRect(0, 0, 320, 180);

    ctx.fillStyle = "#26382b";
    ctx.fillRect(0, 30, 320, 82);

    // Tree trunks and canopy
    ctx.fillStyle = "#101a17";
    ctx.fillRect(20, 0, 22, 127);
    ctx.fillRect(88, 0, 17, 116);
    ctx.fillRect(220, 0, 19, 118);
    ctx.fillRect(282, 0, 25, 130);

    ctx.fillStyle = "#314331";
    ctx.fillRect(0, 12, 65, 24);
    ctx.fillRect(66, 0, 54, 23);
    ctx.fillRect(195, 8, 57, 26);
    ctx.fillRect(259, 0, 61, 31);

    // Brook and forest floor
    ctx.fillStyle = "#514633";
    ctx.fillRect(0, 112, 320, 68);

    ctx.fillStyle = "#45636a";
    ctx.fillRect(0, 119, 320, 9);
    ctx.fillRect(30, 128, 100, 4);
    ctx.fillRect(205, 128, 115, 4);

    // Hester, Dimmesdale, and Pearl meet in the forest
    drawPerson(drawHester, ctx, 93, 103, 1.15, time);
    drawPerson(drawDimmesdale, ctx, 151, 103, 0.85, time);
    drawPearl(ctx, 192, 103);

    // Chillingworth watches from among the trees
    drawChillingworth(ctx, 259, 103);

    // Card border
    ctx.strokeStyle = "#897654";
    ctx.lineWidth = 1;
    ctx.strokeRect(8, 8, 304, 164);

    ctx.textAlign = "center";
    ctx.textBaseline = "top";

    ctx.fillStyle = "#f0e4c8";
    ctx.font = "bold 12px monospace";
    ctx.fillText("CHAPTER THREE", 160, 14);

    ctx.fillStyle = "#d45b50";
    ctx.font = "bold 10px monospace";
    ctx.fillText("THE FOREST", 160, 30);

    ctx.fillStyle = "#fff2d2";
    ctx.font = "7px monospace";
    ctx.fillText("Hester reveals Chillingworth's secret.", 160, 128);
    ctx.fillText("In the forest, she and Dimmesdale plan their escape.", 160, 139);
    ctx.fillText("Election Day draws near.", 160, 150);

    ctx.font = "7px monospace";
    ctx.fillStyle = "#bdb49b";
    ctx.fillText("CLICK OR PRESS ENTER TO CONTINUE", 160, 161);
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