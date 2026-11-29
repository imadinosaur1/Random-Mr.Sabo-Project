import { drawHester } from "../../components/sprite.js";

export function createChapterOneTransition(canvas) {
  let advanceRequested = false;
  let finished = false;
  let active = false;

  function removeListeners() {
    window.removeEventListener("keydown", handleKeyDown);
    canvas.removeEventListener("pointerdown", handlePointerDown);
  }

  function handleKeyDown(event) {
    if (!active || finished) return;

    if (["Enter", " ", "ArrowRight"].includes(event.key)) {
      event.preventDefault();
      advanceRequested = true;
    }
  }

  function handlePointerDown() {
    if (active && !finished) {
      advanceRequested = true;
    }
  }

  window.addEventListener("keydown", handleKeyDown);
  canvas.addEventListener("pointerdown", handlePointerDown);

  function start() {
    advanceRequested = false;
    finished = false;
    active = true;
  }

  function update() {
    if (!active || !advanceRequested || finished) return;

    advanceRequested = false;
    finished = true;
    active = false;
    removeListeners();
  }

  function drawPerson(ctx, x, y, coatColor, hairColor = "#292721") {
    // Hair and face.
    ctx.fillStyle = hairColor;
    ctx.fillRect(x - 5, y - 22, 10, 5);

    ctx.fillStyle = "#d5a77e";
    ctx.fillRect(x - 3, y - 18, 6, 7);

    // Coat and legs.
    ctx.fillStyle = coatColor;
    ctx.fillRect(x - 6, y - 11, 12, 13);

    ctx.fillStyle = "#242522";
    ctx.fillRect(x - 4, y + 2, 3, 3);
    ctx.fillRect(x + 1, y + 2, 3, 3);
  }

  function draw(ctx) {
    ctx.clearRect(0, 0, 320, 180);

    // Background and border.
    ctx.fillStyle = "#20251f";
    ctx.fillRect(0, 0, 320, 180);

    ctx.strokeStyle = "#897654";
    ctx.lineWidth = 1;
    ctx.strokeRect(8, 8, 304, 164);

    // Chapter title.
    ctx.textAlign = "center";
    ctx.textBaseline = "top";

    ctx.fillStyle = "#f0e4c8";
    ctx.font = "bold 14px monospace";
    ctx.fillText("CHAPTER ONE", 160, 17);

    ctx.fillStyle = "#d45b50";
    ctx.font = "bold 9px monospace";
    ctx.fillText("A CHILD IN QUESTION", 160, 36);

    // Governor's Hall.
    ctx.fillStyle = "#414238";
    ctx.fillRect(211, 52, 77, 56);

    ctx.fillStyle = "#75563a";
    ctx.fillRect(204, 48, 91, 5);
    ctx.fillRect(216, 63, 67, 3);
    ctx.fillRect(218, 63, 3, 26);
    ctx.fillRect(278, 63, 3, 26);
    ctx.fillRect(230, 66, 3, 20);
    ctx.fillRect(250, 66, 3, 20);
    ctx.fillRect(270, 66, 3, 20);

    // Governor and another official.
    drawPerson(ctx, 237, 81, "#46504a");
    drawPerson(ctx, 264, 81, "#514239");

    // Hester.
    ctx.save();
    drawHester(ctx, { x: 55, y: 91, moving: false }, 0);
    ctx.restore();

    // Pearl.
    ctx.fillStyle = "#d5a77e";
    ctx.fillRect(68, 84, 6, 6);

    ctx.fillStyle = "#e2d8bd";
    ctx.fillRect(66, 90, 10, 11);

    ctx.fillStyle = "#8e2630";
    ctx.fillRect(66, 98, 10, 3);

    // Chillingworth, shown as a physician.
    drawPerson(ctx, 119, 91, "#5a4936", "#9a9584");

    // Dimmesdale, shown as a minister.
    drawPerson(ctx, 177, 91, "#292b30");
    ctx.fillStyle = "#eee2c8";
    ctx.fillRect(174, 80, 6, 3);

    // Medicine bottle.
    ctx.fillStyle = "#9b7547";
    ctx.fillRect(103, 102, 9, 12);
    ctx.fillRect(105, 98, 5, 4);

    // Needle and thread.
    ctx.strokeStyle = "#d9c69f";
    ctx.beginPath();
    ctx.moveTo(131, 108);
    ctx.lineTo(151, 101);
    ctx.stroke();

    // Rosebush.
    ctx.fillStyle = "#263b2e";
    ctx.fillRect(288, 100, 15, 12);

    ctx.fillStyle = "#3d5b3b";
    ctx.fillRect(284, 105, 21, 8);

    ctx.fillStyle = "#a9363d";
    ctx.fillRect(289, 96, 5, 5);
    ctx.fillRect(298, 98, 5, 5);

    // Preview details.
    ctx.fillStyle = "#e2d8bd";
    ctx.font = "7px monospace";
    ctx.fillText(
      "HESTER & PEARL  •  CHILLINGWORTH  •  DIMMESDALE",
      160,
      124
    );
    ctx.fillText(
      "MEDICINE  •  NEEDLEWORK  •  ROSES  •  THE GOVERNOR'S HALL",
      160,
      136
    );

    ctx.fillStyle = "#fff2d2";
    ctx.font = "8px monospace";
    ctx.fillText("CLICK OR PRESS ENTER TO BEGIN", 160, 157);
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