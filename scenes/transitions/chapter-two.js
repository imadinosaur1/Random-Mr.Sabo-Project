import { drawHester } from "../../components/sprite.js";

export function createChapterTwoTransition(canvas) {
  const pages = [
    {
      heading: "CHAPTER II",
      speaker: "THE LEECH",
      lines: [
        "A physician draws closer to the minister.",
        "A hidden guilt begins to surface."
      ]
    },
    {
      heading: "YEARS LATER",
      speaker: "NARRATOR",
      lines: [
        "Dimmesdale's health weakens. Chillingworth becomes his physician",
        "and comes to live under the same roof."
      ]
    },
    {
      heading: "THE PHYSICIAN",
      speaker: "NARRATOR",
      lines: [
        "Chillingworth watches and questions the minister, searching",
        "for the secret behind his suffering."
      ]
    },
    {
      heading: "THE SECRET",
      speaker: "NARRATOR",
      lines: [
        "While Dimmesdale sleeps, Chillingworth discovers a mark",
        "that confirms his suspicion."
      ]
    },
    {
      heading: "MIDNIGHT",
      speaker: "NARRATOR",
      lines: [
        "Alone beneath the night sky, Dimmesdale climbs the scaffold."
      ]
    },
    {
      heading: "THE SCAFFOLD",
      speaker: "NARRATOR",
      lines: [
        "Hester and Pearl join him. Chillingworth watches nearby.",
        "A strange red light crosses the sky."
      ]
    }
  ];

  let pageIndex = 0;
  let advanceRequested = false;
  let isActive = false;
  let finished = false;

  function handleKeyDown(event) {
    if (!isActive || event.repeat) return;

    if (["Enter", " ", "ArrowRight"].includes(event.key)) {
      event.preventDefault();
      advanceRequested = true;
    }
  }

  function handlePointerDown() {
    if (isActive) advanceRequested = true;
  }

  function start() {
    pageIndex = 0;
    advanceRequested = false;
    finished = false;
    isActive = true;

    window.addEventListener("keydown", handleKeyDown);
    canvas.addEventListener("pointerdown", handlePointerDown);
  }

  function update() {
    if (!isActive || !advanceRequested) return;

    advanceRequested = false;
    pageIndex++;

    if (pageIndex >= pages.length) {
      pageIndex = pages.length - 1;
      isActive = false;
      finished = true;

      window.removeEventListener("keydown", handleKeyDown);
      canvas.removeEventListener("pointerdown", handlePointerDown);
    }
  }

  function drawPearl(ctx, x, y) {
    ctx.fillStyle = "#70482f";
    ctx.fillRect(x - 5, y - 14, 10, 8);

    ctx.fillStyle = "#d5a77e";
    ctx.fillRect(x - 3, y - 11, 6, 6);

    ctx.fillStyle = "#a52f3b";
    ctx.fillRect(x - 5, y - 5, 10, 12);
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

  function drawChamber(ctx) {
    ctx.fillStyle = "#34332e";
    ctx.fillRect(0, 0, 320, 180);

    ctx.fillStyle = "#51483b";
    ctx.fillRect(0, 112, 320, 68);

    // Window
    ctx.fillStyle = "#202522";
    ctx.fillRect(30, 20, 55, 60);
    ctx.fillStyle = "#7d8980";
    ctx.fillRect(35, 25, 45, 50);
    ctx.fillStyle = "#302820";
    ctx.fillRect(56, 25, 3, 50);
    ctx.fillRect(35, 49, 45, 3);

    // Bed
    ctx.fillStyle = "#493a2c";
    ctx.fillRect(100, 89, 82, 10);
    ctx.fillRect(107, 99, 5, 22);
    ctx.fillRect(169, 99, 5, 22);

    // Medicine table and bottle
    ctx.fillStyle = "#493a2c";
    ctx.fillRect(215, 94, 52, 6);
    ctx.fillRect(220, 100, 4, 21);
    ctx.fillRect(258, 100, 4, 21);

    ctx.fillStyle = "#9b7547";
    ctx.fillRect(236, 75, 9, 16);
    ctx.fillStyle = "#c8a96b";
    ctx.fillRect(238, 71, 5, 4);

    drawPerson(ctx, 130, 89, "#514239");
    drawPerson(ctx, 190, 102, "#514239");
  }

  function drawScaffold(ctx) {
    ctx.fillStyle = "#171d25";
    ctx.fillRect(0, 0, 320, 180);

    // Moon and red streak in the sky
    ctx.fillStyle = "#d8d0ae";
    ctx.fillRect(252, 22, 20, 20);

    ctx.fillStyle = "#9c4545";
    ctx.fillRect(203, 42, 61, 2);
    ctx.fillRect(223, 46, 38, 2);

    // Scaffold
    ctx.fillStyle = "#5a412c";
    ctx.fillRect(104, 121, 112, 8);
    ctx.fillRect(113, 129, 6, 24);
    ctx.fillRect(201, 129, 6, 24);
    ctx.fillRect(96, 153, 34, 5);
    ctx.fillRect(90, 158, 42, 5);

    // Pillory frame
    ctx.fillRect(142, 87, 5, 34);
    ctx.fillRect(175, 87, 5, 34);
    ctx.fillRect(142, 87, 38, 5);

    drawPerson(ctx, 145, 119, "#40384a");
    drawPearl(ctx, 169, 119);
    drawPerson(ctx, 194, 119, "#514239");
    drawPerson(ctx, 265, 113, "#514239");

    // Hester on the scaffold
    ctx.save();
    ctx.translate(164, 119);
    ctx.scale(1.35, 1.35);
    ctx.translate(-164, -119);
    drawHester(ctx, {
      x: 164,
      y: 119,
      moving: false,
      facing: "down"
    }, 0);
    ctx.restore();
  }

  function draw(ctx, time) {
    ctx.clearRect(0, 0, 320, 180);

    const page = pages[pageIndex];

    if (pageIndex < 4) {
      drawChamber(ctx);
    } else {
      drawScaffold(ctx);
    }

    // Text panel
    ctx.save();
    ctx.globalAlpha = 1;
    ctx.textAlign = "left";
    ctx.textBaseline = "top";

    ctx.fillStyle = "rgba(15, 17, 15, 0.82)";
    ctx.fillRect(16, 103, 288, 73);

    ctx.fillStyle = "#ff6b60";
    ctx.font = "bold 8px monospace";
    ctx.fillText(page.heading, 24, 109);

    ctx.fillStyle = "#fff2d2";
    ctx.font = "bold 9px monospace";
    ctx.fillText(page.speaker, 24, 120);

    ctx.font = "8px monospace";
    page.lines.forEach((line, index) => {
      ctx.fillText(line, 24, 134 + index * 10, 256);
    });

    ctx.fillStyle = "#bdb49b";
    ctx.font = "7px monospace";
    ctx.fillText("ENTER / CLICK: CONTINUE", 24, 166);

    ctx.restore();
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