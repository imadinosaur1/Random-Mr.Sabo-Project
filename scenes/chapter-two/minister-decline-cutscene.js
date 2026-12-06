import {
  drawHester,
  drawDimmesdale
} from "../../components/sprite.js";

export function createMinisterDeclineCutscene(canvas) {
  const pages = [
    {
      scene: "study",
      speaker: "NARRATOR",
      lines: [
        "Weeks pass. Chillingworth stays close to",
        "Dimmesdale as his physician."
      ]
    },
    {
      scene: "study",
      speaker: "NARRATOR",
      lines: [
        "The minister grows pale and weak. His hand",
        "often rests over his heart."
      ]
    },
    {
      scene: "garden",
      speaker: "PEARL",
      lines: [
        "The Black Man got the minister!",
        "He has marked him, just like you, Mother."
      ]
    },
    {
      scene: "study",
      speaker: "NARRATOR",
      lines: [
        "Chillingworth watches Dimmesdale closely,",
        "searching for the cause of his suffering."
      ]
    },
    {
      scene: "discovery",
      speaker: "NARRATOR",
      lines: [
        "One night, he finds the minister asleep",
        "and draws back his clothing."
      ]
    },
    {
      scene: "reveal",
      speaker: "NARRATOR",
      lines: [
        "A scarlet A is revealed over Dimmesdale's",
        "heart. Chillingworth now knows his secret."
      ]
    }
  ];

  let pageIndex = 0;
  let advanceRequested = false;
  let active = false;
  let finished = false;

  function handleKeyDown(event) {
    if (!active || event.repeat) return;

    if (["Enter", " ", "ArrowRight"].includes(event.key)) {
      event.preventDefault();
      advanceRequested = true;
    }

    if (event.key === "Escape") {
      finish();
    }
  }

  function handlePointerDown() {
    if (active) advanceRequested = true;
  }

  function finish() {
    active = false;
    finished = true;
    removeListeners();
  }

  function removeListeners() {
    window.removeEventListener("keydown", handleKeyDown);
    canvas.removeEventListener("pointerdown", handlePointerDown);
  }

  function start() {
    pageIndex = 0;
    advanceRequested = false;
    active = true;
    finished = false;

    window.addEventListener("keydown", handleKeyDown);
    canvas.addEventListener("pointerdown", handlePointerDown);
  }

  function update() {
    if (!active || !advanceRequested) return;

    advanceRequested = false;
    pageIndex++;

    if (pageIndex >= pages.length) {
      pageIndex = pages.length - 1;
      finish();
    }
  }

  function drawPearl(ctx, x, y) {
    ctx.fillStyle = "#70482f";
    ctx.fillRect(x - 5, y - 16, 10, 8);

    ctx.fillStyle = "#d5a77e";
    ctx.fillRect(x - 4, y - 13, 8, 7);

    ctx.fillStyle = "#a52f3b";
    ctx.fillRect(x - 6, y - 6, 12, 14);

    ctx.fillStyle = "#302820";
    ctx.fillRect(x - 5, y + 8, 4, 3);
    ctx.fillRect(x + 1, y + 8, 4, 3);
  }

  function drawChillingworth(ctx, x, y) {
    ctx.fillStyle = "#9a9584";
    ctx.fillRect(x - 6, y - 21, 12, 5);

    ctx.fillStyle = "#d5a77e";
    ctx.fillRect(x - 4, y - 16, 8, 8);

    ctx.fillStyle = "#514239";
    ctx.fillRect(x - 8, y - 8, 16, 18);

    ctx.fillStyle = "#302820";
    ctx.fillRect(x - 6, y + 10, 5, 4);
    ctx.fillRect(x + 1, y + 10, 5, 4);
  }

  function drawStudy(ctx) {
    ctx.fillStyle = "#242b2b";
    ctx.fillRect(0, 0, 320, 180);

    ctx.fillStyle = "#504637";
    ctx.fillRect(0, 105, 320, 75);

    // Window
    ctx.fillStyle = "#171d22";
    ctx.fillRect(22, 20, 66, 54);
    ctx.fillStyle = "#596c70";
    ctx.fillRect(27, 25, 56, 44);
    ctx.fillStyle = "#302820";
    ctx.fillRect(53, 25, 4, 44);
    ctx.fillRect(27, 45, 56, 4);

    // Desk and medicine
    ctx.fillStyle = "#493a2c";
    ctx.fillRect(232, 78, 66, 7);
    ctx.fillRect(238, 85, 5, 25);
    ctx.fillRect(286, 85, 5, 25);

    ctx.fillStyle = "#9b7547";
    ctx.fillRect(253, 61, 9, 13);
    ctx.fillRect(255, 57, 5, 4);
  }

  function drawGarden(ctx) {
    ctx.fillStyle = "#536044";
    ctx.fillRect(0, 0, 320, 180);

    ctx.fillStyle = "#303a31";
    ctx.fillRect(0, 0, 320, 68);

    // Governor's garden wall and path
    ctx.fillStyle = "#7b684d";
    ctx.fillRect(0, 103, 320, 18);
    ctx.fillStyle = "#d3c39f";
    ctx.fillRect(21, 49, 92, 5);
    ctx.fillRect(21, 54, 4, 39);
    ctx.fillRect(109, 54, 4, 39);
    ctx.fillRect(44, 54, 4, 39);
    ctx.fillRect(88, 54, 4, 39);
  }

  function drawReveal(ctx, time) {
    drawStudy(ctx);

    // Dimmesdale lies in shadow while Chillingworth discovers the mark.
    ctx.fillStyle = "#403a33";
    ctx.fillRect(86, 82, 150, 27);
    ctx.fillStyle = "#b9aa8b";
    ctx.fillRect(91, 78, 51, 8);

    drawDimmesdale(ctx, {
      x: 157,
      y: 101,
      moving: false,
      facing: "down"
    }, time);

    drawChillingworth(ctx, 215, 98);

    // A symbolic scarlet mark over the heart.
    ctx.fillStyle = "#a52f3b";
    ctx.font = "bold 11px monospace";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("A", 154, 95);

    // Chillingworth's startled hand.
    ctx.fillStyle = "#d5a77e";
    ctx.fillRect(202, 89, 5, 5);
  }

  function draw(ctx, time) {
    ctx.clearRect(0, 0, 320, 180);

    const page = pages[pageIndex];

    if (page.scene === "study" || page.scene === "discovery") {
      drawStudy(ctx);

      drawDimmesdale(ctx, {
        x: 145,
        y: 101,
        moving: false,
        facing: "down"
      }, time);

      drawChillingworth(ctx, 222, 101);
    } else if (page.scene === "garden") {
      drawGarden(ctx);

      drawHester(ctx, {
        x: 91,
        y: 101,
        moving: false,
        facing: "right"
      }, time);

      drawPearl(ctx, 117, 101);
      drawDimmesdale(ctx, {
        x: 207,
        y: 101,
        moving: false,
        facing: "down"
      }, time);

      drawChillingworth(ctx, 251, 101);
    } else if (page.scene === "reveal") {
      drawReveal(ctx, time);
    }

    // Dialogue panel
    ctx.fillStyle = "rgba(15, 17, 15, 0.9)";
    ctx.fillRect(16, 111, 288, 65);

    ctx.textAlign = "left";
    ctx.textBaseline = "top";

    ctx.fillStyle = "#d45b50";
    ctx.font = "bold 8px monospace";
    ctx.fillText(page.speaker, 24, 118);

    ctx.fillStyle = "#fff2d2";
    ctx.font = "8px monospace";
    page.lines.forEach((line, index) => {
      ctx.fillText(line, 24, 134 + index * 11);
    });

    ctx.fillStyle = "#bdb49b";
    ctx.font = "7px monospace";
    ctx.fillText("ENTER / CLICK: CONTINUE     ESC: SKIP", 24, 166);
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