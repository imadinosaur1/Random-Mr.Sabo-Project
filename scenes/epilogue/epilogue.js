import { drawHester } from "../../components/sprite.js";

export function createEpilogue(canvas) {
  const pages = [
    { type: "title" },
    {
      type: "chillingworth",
      speaker: "NARRATOR",
      lines: [
        "Within a year, Chillingworth dies, leaving",
        "his estate to Pearl."
      ]
    },
    {
      type: "pearl",
      speaker: "NARRATOR",
      lines: [
        "Pearl leaves Boston with her inheritance.",
        "Her later life remains uncertain."
      ]
    },
    {
      type: "hibbins",
      speaker: "NARRATOR",
      lines: [
        "Years later, Mistress Hibbins is executed",
        "as a witch."
      ]
    },
    {
      type: "hester",
      speaker: "NARRATOR",
      lines: [
        "Years later, Hester returns alone and wears",
        "the scarlet letter by her own choice."
      ]
    },
    {
      type: "grave",
      speaker: "NARRATOR",
      lines: [
        "Hester and Dimmesdale are buried near one",
        "another beneath a stone marked with an A."
      ]
    },
    {
      type: "end"
    }
  ];

  let pageIndex = 0;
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
    pageIndex = 0;
    active = true;
    finished = false;
    advanceRequested = false;

    window.addEventListener("keydown", handleKeyDown);
    canvas.addEventListener("pointerdown", handlePointerDown);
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

  function drawTitleCard(ctx) {
    ctx.fillStyle = "#20251f";
    ctx.fillRect(0, 0, 320, 180);

    ctx.strokeStyle = "#897654";
    ctx.lineWidth = 1;
    ctx.strokeRect(8, 8, 304, 164);

    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    ctx.fillStyle = "#f0e4c8";
    ctx.font = "bold 14px monospace";
    ctx.fillText("EPILOGUE", 160, 61);

    ctx.fillStyle = "#d45b50";
    ctx.font = "bold 8px monospace";
    ctx.fillText("WHAT REMAINS", 160, 82);

    ctx.fillStyle = "#e2d8bd";
    ctx.font = "7px monospace";
    ctx.fillText("The years carry the story beyond the scaffold.", 160, 108);

    ctx.fillStyle = "#fff2d2";
    ctx.fillText("CLICK OR PRESS ENTER TO CONTINUE", 160, 151);
  }

  function drawChillingworth(ctx) {
    ctx.fillStyle = "#252923";
    ctx.fillRect(0, 0, 320, 180);

    // A quiet, empty study
    ctx.fillStyle = "#514633";
    ctx.fillRect(0, 112, 320, 68);

    ctx.fillStyle = "#493a2c";
    ctx.fillRect(48, 94, 74, 7);
    ctx.fillRect(54, 101, 5, 24);
    ctx.fillRect(111, 101, 5, 24);

    // Medicine bottle left behind
    ctx.fillStyle = "#9b7547";
    ctx.fillRect(79, 78, 9, 15);
    ctx.fillRect(81, 74, 5, 4);

    // Chillingworth, shown quietly at rest
    ctx.fillStyle = "#8d897b";
    ctx.fillRect(202, 76, 14, 7);
    ctx.fillStyle = "#c8a17b";
    ctx.fillRect(204, 82, 10, 10);
    ctx.fillStyle = "#403b35";
    ctx.fillRect(196, 92, 26, 25);
  }

  function drawPearl(ctx) {
    ctx.fillStyle = "#536044";
    ctx.fillRect(0, 0, 320, 180);

    // Shore
    ctx.fillStyle = "#b69c68";
    ctx.fillRect(0, 104, 320, 11);
    ctx.fillStyle = "#4d6970";
    ctx.fillRect(0, 115, 320, 65);

    // Ship sailing away
    ctx.fillStyle = "#302820";
    ctx.fillRect(180, 90, 83, 12);
    ctx.fillRect(194, 84, 55, 7);
    ctx.fillStyle = "#ddd1b2";
    ctx.fillRect(211, 44, 3, 41);
    ctx.fillRect(215, 48, 29, 31);
    ctx.fillRect(184, 55, 25, 24);

    // Pearl, older and leaving the shore
    ctx.fillStyle = "#70482f";
    ctx.fillRect(82, 69, 13, 9);
    ctx.fillStyle = "#d5a77e";
    ctx.fillRect(84, 77, 9, 9);
    ctx.fillStyle = "#84303a";
    ctx.fillRect(80, 86, 18, 25);
    ctx.fillStyle = "#302820";
    ctx.fillRect(82, 111, 5, 7);
    ctx.fillRect(92, 111, 5, 7);
  }

  function drawHibbins(ctx) {
    ctx.fillStyle = "#252923";
    ctx.fillRect(0, 0, 320, 180);

    // Town square at dusk
    ctx.fillStyle = "#514633";
    ctx.fillRect(0, 108, 320, 72);

    ctx.fillStyle = "#3b3932";
    ctx.fillRect(65, 45, 190, 63);

    // A lit window and a distant silhouette
    ctx.fillStyle = "#b69b62";
    ctx.fillRect(221, 57, 23, 28);
    ctx.fillStyle = "#171a18";
    ctx.fillRect(229, 60, 8, 23);
  }

  function drawHesterScene(ctx, time) {
    ctx.fillStyle = "#536044";
    ctx.fillRect(0, 0, 320, 180);

    ctx.fillStyle = "#514633";
    ctx.fillRect(0, 107, 320, 73);

    // Cottage
    ctx.fillStyle = "#493a2c";
    ctx.fillRect(42, 43, 91, 67);
    ctx.fillStyle = "#302820";
    ctx.fillRect(34, 39, 107, 10);
    ctx.fillRect(62, 22, 51, 18);
    ctx.fillStyle = "#d0b77f";
    ctx.fillRect(62, 61, 18, 18);
    ctx.fillStyle = "#302820";
    ctx.fillRect(100, 78, 20, 32);

    drawHester(ctx, {
      x: 204,
      y: 103,
      moving: false,
      facing: "down"
    }, time);
  }

  function drawGrave(ctx) {
    ctx.fillStyle = "#303b31";
    ctx.fillRect(0, 0, 320, 180);

    ctx.fillStyle = "#514633";
    ctx.fillRect(0, 117, 320, 63);

    // Two graves beneath one dark stone
    ctx.fillStyle = "#262924";
    ctx.fillRect(105, 63, 110, 64);

    ctx.fillStyle = "#776f5c";
    ctx.fillRect(111, 68, 98, 54);

    ctx.fillStyle = "#a52f3b";
    ctx.font = "bold 25px monospace";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("A", 160, 94);
  }

  function drawCaption(ctx, page) {
    ctx.fillStyle = "rgba(12, 14, 17, 0.92)";
    ctx.fillRect(12, 125, 296, 51);

    ctx.textAlign = "left";
    ctx.textBaseline = "top";

    ctx.fillStyle = "#d45b50";
    ctx.font = "bold 7px monospace";
    ctx.fillText(page.speaker, 20, 130);

    ctx.fillStyle = "#fff2d2";
    ctx.font = "7px monospace";
    page.lines.forEach((line, index) => {
      ctx.fillText(line, 20, 141 + index * 9);
    });

    ctx.fillStyle = "#bdb49b";
    ctx.font = "6px monospace";
    ctx.fillText("ENTER / CLICK: CONTINUE", 20, 169);
  }

  function drawEndCard(ctx) {
  ctx.fillStyle = "#20251f";
  ctx.fillRect(0, 0, 320, 180);

  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = "#f0e4c8";
  ctx.font = "bold 18px monospace";
  ctx.fillText("The End", 160, 90);
}

  function draw(ctx, time) {
    ctx.clearRect(0, 0, 320, 180);

    const page = pages[pageIndex];

    if (page.type === "title") {
      drawTitleCard(ctx);
      return;
    }

    if (page.type === "chillingworth") {
      drawChillingworth(ctx);
    } else if (page.type === "pearl") {
      drawPearl(ctx);
    } else if (page.type === "hibbins") {
      drawHibbins(ctx);
    } else if (page.type === "hester") {
      drawHesterScene(ctx, time);
    } else if (page.type === "grave") {
      drawGrave(ctx);
    } if (page.type === "end") {
  drawEndCard(ctx);
  return;
}

    drawCaption(ctx, page);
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