import { drawHester } from "../../components/sprite.js";

export function createOpeningScene(canvas) {
 const pages = [
  {
    heading: "NARRATOR",
    lines: [
      "Boston. A crowd gathers outside the prison."
    ]
  },
   {
    heading: "NARRATOR",
    lines: ["The prison door opens onto a waiting crowd."]
  },
  {
    heading: "TOWNSPERSON",
    lines: [
      "There she is. Hester Prynne."
    ]
  },
  {
    heading: "ANOTHER VOICE",
    lines: [
      "Look at the letter on her dress."
    ]
  },
   {
    heading: "NARRATOR",
    lines: [
      "The town sees a symbol.",
      "Hester is more than what it says about her."
    ]
  },
   {
    heading: "BEADLE",
    lines: ["This way, Hester Prynne."]
  },
  {
    heading: "TOWNSPERSON",
    lines: ["They are taking her to the scaffold."]
  },
  {
    heading: "HESTER",
    lines: ["Stay close, Pearl. Keep walking with me."]
  },
  {
    heading: "NARRATOR",
    lines: ["The crowd watches as Hester approaches the platform."]
  }
];

  let pageIndex = 0;
  let advanceRequested = false;
  let finished = false;
  let sceneStartTime = null;

  function handleKeyDown(event) {
    if (event.key === "Escape") {
      finished = true;
      removeListeners();
      return;
    }

    if (["Enter", " ", "ArrowRight"].includes(event.key)) {
      event.preventDefault();
      advanceRequested = true;
    }
  }

  function handlePointerDown() {
    advanceRequested = true;
  }

  function removeListeners() {
    window.removeEventListener("keydown", handleKeyDown);
    canvas.removeEventListener("pointerdown", handlePointerDown);
  }

  window.addEventListener("keydown", handleKeyDown);
  canvas.addEventListener("pointerdown", handlePointerDown);

  function update() {
    if (!advanceRequested || finished) return;

    advanceRequested = false;
    pageIndex++;

    if (pageIndex >= pages.length) {
      finished = true;
      removeListeners();
    }
  }

  function draw(ctx, time) {
  if (sceneStartTime === null) {
    sceneStartTime = time;
  }

  const elapsed = (time - sceneStartTime) / 1000;
  const progress = Math.min(elapsed / 3.5, 1);
  const hesterX = Math.round(58 + progress * 110);
  const walking = progress < 1;
  const page = pages[pageIndex] ?? pages[pages.length - 1];

  ctx.clearRect(0, 0, 320, 180);

  // Town square background and distant buildings.
  ctx.fillStyle = "#30362f";
  ctx.fillRect(0, 0, 320, 180);

  ctx.fillStyle = "#414238";
  ctx.fillRect(0, 28, 78, 74);
  ctx.fillRect(83, 43, 62, 59);
  ctx.fillRect(246, 34, 74, 68);

  // Windows.
  ctx.fillStyle = "#252a25";
  ctx.fillRect(12, 45, 15, 18);
  ctx.fillRect(48, 45, 15, 18);
  ctx.fillRect(96, 57, 13, 16);
  ctx.fillRect(269, 51, 15, 18);
  ctx.fillRect(295, 51, 15, 18);

  // Square and path toward the scaffold.
  ctx.fillStyle = "#554a3a";
  ctx.fillRect(0, 103, 320, 77);
  ctx.fillStyle = "#79684a";
  ctx.fillRect(48, 96, 166, 20);

  // Raised scaffold platform and steps.
  ctx.fillStyle = "#654b34";
  ctx.fillRect(222, 76, 75, 7);
  ctx.fillRect(229, 83, 7, 22);
  ctx.fillRect(283, 83, 7, 22);
  ctx.fillRect(207, 96, 15, 5);
  ctx.fillRect(212, 91, 15, 5);
  ctx.fillRect(217, 86, 15, 5);

  // A simple railing behind the platform.
  ctx.fillStyle = "#75563a";
  ctx.fillRect(228, 61, 5, 15);
  ctx.fillRect(287, 61, 5, 15);
  ctx.fillRect(228, 61, 64, 4);

  // Watching townspeople.
  ctx.fillStyle = "#181b19";
  ctx.fillRect(18, 84, 12, 25);
  ctx.fillRect(20, 76, 8, 9);
  ctx.fillRect(100, 87, 12, 22);
  ctx.fillRect(102, 79, 8, 9);
  ctx.fillRect(294, 84, 12, 25);
  ctx.fillRect(296, 76, 8, 9);

  // Beadle escorting Hester.
  const beadleX = hesterX + 16;
  const step = walking && Math.floor(time / 140) % 2;

  ctx.fillStyle = "#242a31";
  ctx.fillRect(beadleX - 4, 87, 9, 17);
  ctx.fillStyle = "#b48a65";
  ctx.fillRect(beadleX - 3, 80, 7, 7);
  ctx.fillStyle = "#302820";
  ctx.fillRect(beadleX - 4, 78, 9, 3);
  ctx.fillRect(beadleX - 3, 104, 3, step ? 5 : 3);
  ctx.fillRect(beadleX + 1, 104, 3, step ? 3 : 5);

  // Draw Hester in front of the escort.
  ctx.save();
  drawHester(ctx, { x: hesterX, y: 94, moving: walking }, time);
  ctx.restore();

  // Caption panel and dialogue.
  ctx.fillStyle = "rgba(15, 17, 15, 0.75)";
  ctx.fillRect(0, 116, 320, 64);

  ctx.globalAlpha = 1;
  ctx.textAlign = "left";
  ctx.textBaseline = "top";

  ctx.fillStyle = "#ff6b60";
  ctx.font = "bold 12px monospace";
  ctx.fillText(page.heading, 12, 123);

  ctx.fillStyle = "#fff2d2";
  ctx.font = "10px monospace";
  page.lines.forEach((line, index) => {
    ctx.fillText(line, 12, 139 + index * 12);
  });

  ctx.fillStyle = "#fff2d2";
  ctx.font = "8px monospace";
  ctx.fillText("ENTER / CLICK: CONTINUE     ESC: SKIP", 12, 169);
}

  return {
    update,
    draw,
    get finished() {
      return finished;
    }
  };
}