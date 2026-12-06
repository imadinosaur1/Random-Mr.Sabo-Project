export function createChapterTwoTransition(canvas) {
  let active = false;
  let advanceRequested = false;
  let finished = false;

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
    advanceRequested = false;

    window.removeEventListener("keydown", handleKeyDown);
    canvas.removeEventListener("pointerdown", handlePointerDown);
  }

  function draw(ctx) {
    ctx.clearRect(0, 0, 320, 180);

    // Night background
    ctx.fillStyle = "#171d25";
    ctx.fillRect(0, 0, 320, 180);

    // Moon
    ctx.fillStyle = "#d8d0ae";
    ctx.fillRect(260, 22, 22, 22);

    // Dimmesdale and Chillingworth
    drawPerson(ctx, 77, 100, "#40384a");
    drawPerson(ctx, 112, 100, "#514239");

    // Medicine bottle
    ctx.fillStyle = "#9b7547";
    ctx.fillRect(151, 83, 11, 19);
    ctx.fillStyle = "#c8a96b";
    ctx.fillRect(154, 78, 5, 5);

    // Scaffold silhouette
    ctx.fillStyle = "#5a412c";
    ctx.fillRect(205, 112, 70, 7);
    ctx.fillRect(211, 119, 5, 23);
    ctx.fillRect(264, 119, 5, 23);
    ctx.fillRect(198, 142, 25, 5);
    ctx.fillRect(193, 147, 34, 5);

    ctx.fillRect(226, 87, 4, 25);
    ctx.fillRect(249, 87, 4, 25);
    ctx.fillRect(226, 87, 27, 4);

    // Chapter title panel
    ctx.fillStyle = "rgba(15, 17, 15, 0.88)";
    ctx.fillRect(16, 20, 220, 64);

    ctx.textAlign = "left";
    ctx.textBaseline = "top";

    ctx.fillStyle = "#bdb49b";
    ctx.font = "8px monospace";
    ctx.fillText("CHAPTER TWO", 28, 29);

    ctx.fillStyle = "#fff2d2";
    ctx.font = "bold 16px monospace";
    ctx.fillText("THE LEECH", 28, 43);

    ctx.fillStyle = "#d7c8a4";
    ctx.font = "8px monospace";
    ctx.fillText("A physician draws close to a suffering minister.", 28, 68);

    ctx.fillStyle = "#bdb49b";
    ctx.font = "7px monospace";
    ctx.fillText("ENTER / CLICK: CONTINUE", 16, 164);
  }

  function drawPerson(ctx, x, y, coatColor) {
    ctx.fillStyle = "#c99a70";
    ctx.fillRect(x - 4, y - 18, 8, 8);

    ctx.fillStyle = "#302820";
    ctx.fillRect(x - 6, y - 21, 12, 4);

    ctx.fillStyle = coatColor;
    ctx.fillRect(x - 7, y - 10, 14, 21);

    ctx.fillStyle = "#302820";
    ctx.fillRect(x - 6, y + 11, 5, 5);
    ctx.fillRect(x + 1, y + 11, 5, 5);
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