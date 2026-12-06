import { drawHester } from "../../components/sprite.js";

export function createChapterTwoTransition(canvas) {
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
    // Hair and face
    ctx.fillStyle = hairColor;
    ctx.fillRect(x - 5, y - 22, 10, 5);

    ctx.fillStyle = "#d5a77e";
    ctx.fillRect(x - 3, y - 18, 6, 7);

    // Coat and legs
    ctx.fillStyle = coatColor;
    ctx.fillRect(x - 6, y - 11, 12, 13);

    ctx.fillStyle = "#242522";
    ctx.fillRect(x - 4, y + 2, 3, 3);
    ctx.fillRect(x + 1, y + 2, 3, 3);
  }

  function draw(ctx) {
    ctx.clearRect(0, 0, 320, 180);

    // Background and border
    ctx.fillStyle = "#20251f";
    ctx.fillRect(0, 0, 320, 180);

    ctx.strokeStyle = "#897654";
    ctx.lineWidth = 1;
    ctx.strokeRect(8, 8, 304, 164);

    // Chapter title
    ctx.textAlign = "center";
    ctx.textBaseline = "top";

    ctx.fillStyle = "#f0e4c8";
    ctx.font = "bold 14px monospace";
    ctx.fillText("CHAPTER TWO", 160, 17);

    ctx.fillStyle = "#d45b50";
    ctx.font = "bold 9px monospace";
    ctx.fillText("THE LEECH", 160, 36);

    // Physician's chamber: bed, books, and medicine
    ctx.fillStyle = "#414238";
    ctx.fillRect(24, 55, 97, 53);

    ctx.fillStyle = "#75563a";
    ctx.fillRect(31, 85, 58, 6);
    ctx.fillRect(35, 91, 4, 13);
    ctx.fillRect(81, 91, 4, 13);

    ctx.fillStyle = "#8b8067";
    ctx.fillRect(35, 80, 50, 6);

    // Books
    ctx.fillStyle = "#6f3d35";
    ctx.fillRect(92, 66, 7, 18);
    ctx.fillStyle = "#82704d";
    ctx.fillRect(101, 70, 7, 14);

    // Medicine bottle
    ctx.fillStyle = "#9b7547";
    ctx.fillRect(103, 92, 9, 12);
    ctx.fillRect(105, 88, 5, 4);

    // Midnight sky
    ctx.fillStyle = "#303b42";
    ctx.fillRect(145, 54, 160, 54);

    ctx.fillStyle = "#d8d0ae";
    ctx.fillRect(270, 60, 16, 16);

    // Scaffold and pillory frame
    ctx.fillStyle = "#75563a";
    ctx.fillRect(174, 98, 126, 6);
    ctx.fillRect(181, 104, 5, 10);
    ctx.fillRect(288, 104, 5, 10);
    ctx.fillRect(166, 114, 24, 4);
    ctx.fillRect(161, 118, 30, 4);

    ctx.fillRect(214, 65, 4, 33);
    ctx.fillRect(254, 65, 4, 33);
    ctx.fillRect(214, 65, 44, 4);

    // Dimmesdale, Hester, and Pearl
    drawPerson(ctx, 234, 95, "#292b30");
    ctx.fillStyle = "#eee2c8";
    ctx.fillRect(231, 84, 6, 3);

    ctx.save();
    drawHester(ctx, { x: 205, y: 95, moving: false }, 0);
    ctx.restore();

    ctx.fillStyle = "#70482f";
    ctx.fillRect(218, 80, 8, 6);
    ctx.fillStyle = "#d5a77e";
    ctx.fillRect(219, 84, 6, 6);
    ctx.fillStyle = "#8e2630";
    ctx.fillRect(218, 90, 9, 12);

    // Chillingworth watching from the side
    drawPerson(ctx, 281, 95, "#5a4936", "#9a9584");

    // Red meteor-like streak
    ctx.fillStyle = "#a9363d";
    ctx.fillRect(185, 51, 62, 2);
    ctx.fillRect(209, 48, 38, 2);

    // Preview details
    ctx.fillStyle = "#e2d8bd";
    ctx.font = "7px monospace";
    ctx.fillText(
      "DIMMESDALE  •  CHILLINGWORTH  •  HESTER & PEARL",
      160,
      130
    );
    ctx.fillText(
      "MEDICINE  •  SECRETS  •  THE MIDNIGHT SCAFFOLD",
      160,
      142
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