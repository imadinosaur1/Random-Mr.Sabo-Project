import {
  drawHester,
  drawDimmesdale
} from "../../components/sprite.js";

export function createChapterTwoOpening(canvas) {
  const pages = [
    {
      speaker: "NARRATOR",
      lines: [
        "After the hearing, Hester returns with Pearl",
        "to their remote cottage beside the shore."
      ]
    },
    {
      speaker: "NARRATOR",
      lines: [
        "Hester earns their living through needlework",
        "and gives what she can to the poor and sick."
      ]
    },
    {
      speaker: "NARRATOR",
      lines: [
        "Pearl grows lively and untamed, unlike the",
        "other children in the settlement."
      ]
    },
    {
      speaker: "NARRATOR",
      lines: [
        "The townspeople keep their distance. Hester",
        "remains Pearl's closest companion."
      ]
    },
    {
      speaker: "NARRATOR",
      lines: [
        "Pearl is a source of joy and hope in Hester's",
        "lonely life."
      ]
    },
    {
      speaker: "NARRATOR",
      lines: [
        "Across town, Dimmesdale's health is failing.",
        "Chillingworth stays close as his physician."
      ]
    }
  ];

  let pageIndex = 0;
  let advanceRequested = false;
  let active = false;
  let finished = false;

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

  window.addEventListener("keydown", handleKeyDown);
  canvas.addEventListener("pointerdown", handlePointerDown);

  function start() {
    pageIndex = 0;
    advanceRequested = false;
    finished = false;
    active = true;
  }

  function update() {
    if (!active || !advanceRequested) return;

    advanceRequested = false;
    pageIndex++;

    if (pageIndex >= pages.length) {
      pageIndex = pages.length - 1;
      active = false;
      finished = true;
      removeListeners();
    }
  }

  function drawPearl(ctx, x, y) {
    ctx.fillStyle = "#70482f";
    ctx.fillRect(x - 6, y - 18, 12, 10);

    ctx.fillStyle = "#d5a77e";
    ctx.fillRect(x - 4, y - 15, 8, 8);

    ctx.fillStyle = "#a52f3b";
    ctx.fillRect(x - 7, y - 7, 14, 17);
    ctx.fillRect(x - 9, y, 18, 7);

    ctx.fillStyle = "#302820";
    ctx.fillRect(x - 6, y + 10, 5, 4);
    ctx.fillRect(x + 2, y + 10, 5, 4);
  }

  function drawChillingworth(ctx, x, y) {
    ctx.fillStyle = "#9a9584";
    ctx.fillRect(x - 6, y - 21, 12, 5);

    ctx.fillStyle = "#d5a77e";
    ctx.fillRect(x - 4, y - 16, 8, 8);

    ctx.fillStyle = "#514239";
    ctx.fillRect(x - 7, y - 8, 14, 18);

    ctx.fillStyle = "#302820";
    ctx.fillRect(x - 6, y + 10, 5, 4);
    ctx.fillRect(x + 1, y + 10, 5, 4);
  }

  function drawCottage(ctx) {
    ctx.fillStyle = "#596044";
    ctx.fillRect(0, 0, 320, 180);

    // Sea and hills through the window
    ctx.fillStyle = "#302820";
    ctx.fillRect(20, 16, 78, 58);
    ctx.fillStyle = "#778880";
    ctx.fillRect(25, 21, 68, 48);
    ctx.fillStyle = "#536c70";
    ctx.fillRect(25, 45, 68, 24);
    ctx.fillStyle = "#302820";
    ctx.fillRect(57, 21, 4, 48);
    ctx.fillRect(25, 43, 68, 4);

    // Cottage wall and floor
    ctx.fillStyle = "#51483b";
    ctx.fillRect(0, 0, 320, 112);
    ctx.fillStyle = "#69563e";
    ctx.fillRect(0, 112, 320, 68);

    // Needlework table and red cloth
    ctx.fillStyle = "#493a2c";
    ctx.fillRect(211, 91, 70, 7);
    ctx.fillRect(218, 98, 5, 22);
    ctx.fillRect(269, 98, 5, 22);
    ctx.fillStyle = "#a52f3b";
    ctx.fillRect(230, 82, 28, 9);
  }

  function drawTown(ctx) {
    ctx.fillStyle = "#566044";
    ctx.fillRect(0, 0, 320, 180);

    // Meetinghouse and clustered homes
    ctx.fillStyle = "#51483b";
    ctx.fillRect(18, 35, 84, 65);
    ctx.fillRect(123, 48, 74, 52);
    ctx.fillRect(220, 29, 82, 71);

    ctx.fillStyle = "#49372c";
    ctx.fillRect(12, 29, 96, 10);
    ctx.fillRect(117, 42, 86, 10);
    ctx.fillRect(214, 23, 94, 10);

    // Town path
    ctx.fillStyle = "#806848";
    ctx.fillRect(0, 106, 320, 14);
    ctx.fillRect(136, 100, 16, 80);

    // Distant townspeople
    ctx.fillStyle = "#393c39";
    ctx.fillRect(34, 91, 8, 19);
    ctx.fillRect(238, 89, 8, 21);
  }

  function draw(ctx, time) {
    ctx.clearRect(0, 0, 320, 180);

    const page = pages[pageIndex];

    if (pageIndex === 2 || pageIndex === 3) {
      drawTown(ctx);
    } else {
      drawCottage(ctx);
    }

    if (pageIndex < 5) {
  // Scale Hester up, anchored at her feet.
  ctx.save();
  ctx.translate(105, 108);
  ctx.scale(1.25, 1.25);
  ctx.translate(-105, -108);
  drawHester(ctx, {
    x: 105,
    y: 108,
    moving: false,
    facing: "down"
  }, time);
  ctx.restore();

  // Scale Pearl down, anchored at her feet.
  ctx.save();
  ctx.translate(160, 108);
  ctx.scale(0.75, 0.75);
  ctx.translate(-160, -108);
  drawPearl(ctx, 160, 108);
  ctx.restore();
}
 else {
      // Bridge to Dimmesdale's part of the chapter
      ctx.fillStyle = "#171d25";
      ctx.fillRect(0, 0, 320, 112);

      ctx.fillStyle = "#302820";
      ctx.fillRect(18, 20, 72, 56);
      ctx.fillStyle = "#7d8980";
      ctx.fillRect(23, 25, 62, 46);
      ctx.fillStyle = "#302820";
      ctx.fillRect(52, 25, 4, 46);
      ctx.fillRect(23, 47, 62, 4);

      drawDimmesdale(ctx, {
        x: 155,
        y: 102,
        moving: false,
        facing: "down"
      }, time);

      drawChillingworth(ctx, 218, 102);

      // Medicine bottle
      ctx.fillStyle = "#9b7547";
      ctx.fillRect(259, 86, 9, 13);
      ctx.fillRect(261, 82, 5, 4);
    }

    // Textbox
    ctx.save();
    ctx.globalAlpha = 1;
    ctx.textAlign = "left";
    ctx.textBaseline = "top";

    ctx.fillStyle = "rgba(15, 17, 15, 0.88)";
    ctx.fillRect(16, 111, 288, 65);

    ctx.fillStyle = "#d45b50";
    ctx.font = "bold 8px monospace";
    ctx.fillText(page.speaker, 24, 118);

    ctx.fillStyle = "#fff2d2";
    ctx.font = "8px monospace";

    const wrappedLines = [];
    const maxTextWidth = 256;

    for (const text of page.lines) {
      let line = "";

      for (const word of text.split(" ")) {
        const candidate = line ? `${line} ${word}` : word;

        if (line && ctx.measureText(candidate).width > maxTextWidth) {
          wrappedLines.push(line);
          line = word;
        } else {
          line = candidate;
        }
      }

      if (line) wrappedLines.push(line);
    }

    wrappedLines.slice(0, 3).forEach((line, index) => {
      ctx.fillText(line, 24, 133 + index * 9);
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