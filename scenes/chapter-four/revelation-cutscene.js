import {
  drawHester,
  drawDimmesdale
} from "../../components/sprite.js";

export function createChapterFourRevelation(canvas) {
  const pages = [
    {
      speaker: "NARRATOR",
      lines: [
        "After the sermon, Dimmesdale calls Hester and",
        "Pearl to stand with him at the scaffold."
      ]
    },
    {
      speaker: "DIMMESDALE",
      lines: [
        "Before the town, he confesses the truth",
        "he has carried in silence."
      ]
    },
    {
      speaker: "NARRATOR",
      lines: [
        "He reveals the scarlet mark over his heart.",
        "The crowd sees the truth at last."
      ]
    },
    {
      speaker: "NARRATOR",
      lines: [
        "His strength fails. Hester supports him",
        "as Pearl reaches for her father."
      ]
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
    ctx.fillRect(x - 5, y - 19, 10, 5);

    ctx.fillStyle = "#d5a77e";
    ctx.fillRect(x - 3, y - 14, 6, 7);

    ctx.fillStyle = "#39352f";
    ctx.fillRect(x - 7, y - 7, 14, 19);
  }

  function drawScaledCharacter(ctx, drawFunction, x, y, scale, time) {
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

  function draw(ctx, time) {
    ctx.clearRect(0, 0, 320, 180);

    // Election Day sky, meetinghouse, and crowd
    ctx.fillStyle = "#858b77";
    ctx.fillRect(0, 0, 320, 180);

    ctx.fillStyle = "#514b40";
    ctx.fillRect(0, 88, 320, 92);

    ctx.fillStyle = "#343831";
    ctx.fillRect(22, 36, 88, 70);
    ctx.fillRect(198, 45, 100, 61);

    ctx.fillStyle = "#40352d";
    ctx.fillRect(48, 18, 36, 22);
    ctx.fillRect(59, 8, 14, 12);

    // Scaffold platform
    ctx.fillStyle = "#493426";
    ctx.fillRect(66, 112, 188, 8);
    ctx.fillRect(78, 120, 7, 15);
    ctx.fillRect(235, 120, 7, 15);

    ctx.fillStyle = "#5a412c";
    ctx.fillRect(100, 76, 5, 36);
    ctx.fillRect(215, 76, 5, 36);
    ctx.fillRect(100, 76, 120, 5);

    // Chillingworth watches from below the scaffold
    drawChillingworth(ctx, 274, 112);

    if (pageIndex < 3) {
      drawScaledCharacter(ctx, drawHester, 119, 104, 1.1, time);
      drawScaledCharacter(ctx, drawDimmesdale, 162, 104, 0.9, time);
      drawPearl(ctx, 202, 104);
    } else {
      // Hester and Pearl beside Dimmesdale
      drawScaledCharacter(ctx, drawHester, 120, 111, 1.1, time);
      drawPearl(ctx, 143, 109);

      // Dimmesdale lies down as his strength fails.
      ctx.save();
      ctx.translate(180, 109);
      ctx.rotate(Math.PI / 2);
      ctx.scale(0.75, 0.75);
      drawDimmesdale(ctx, {
        x: 0,
        y: 0,
        moving: false,
        facing: "right"
      }, time);
      ctx.restore();
    }

    // Symbolic, non-graphic scarlet mark over his heart
    if (pageIndex >= 2) {
      ctx.fillStyle = "#c84a46";
      ctx.font = "bold 10px monospace";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("A", 162, 100);
    }

    // Dialogue panel
    const page = pages[pageIndex];

    ctx.fillStyle = "rgba(12, 14, 17, 0.93)";
    ctx.fillRect(12, 137, 296, 43);

    ctx.textAlign = "left";
    ctx.textBaseline = "top";

    ctx.fillStyle = "#d45b50";
    ctx.font = "bold 7px monospace";
    ctx.fillText(page.speaker, 20, 141);

    ctx.fillStyle = "#fff2d2";
    ctx.font = "7px monospace";
    page.lines.forEach((line, index) => {
      ctx.fillText(line, 20, 151 + index * 8);
    });

    ctx.fillStyle = "#bdb49b";
    ctx.font = "6px monospace";
    ctx.fillText("ENTER / CLICK: CONTINUE", 20, 172);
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