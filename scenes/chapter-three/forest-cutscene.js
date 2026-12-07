import {
  drawHester,
  drawDimmesdale
} from "../../components/sprite.js";

export function createForestCutscene(canvas) {
  const pages = [
    {
      speaker: "HESTER",
      lines: [
        "Chillingworth is my husband. He has been",
        "your physician all these years."
      ]
    },
    {
      speaker: "DIMMESDALE",
      lines: [
        "His secret has made his care a torment.",
        "Hester, I forgive you. Let us leave this place."
      ]
    },
    {
      speaker: "NARRATOR",
      lines: [
        "Hester removes the scarlet letter, imagining",
        "a life beyond the town's judgment."
      ]
    },
    {
      speaker: "NARRATOR",
      lines: [
        "Pearl waits on the far bank. She will not come",
        "near until her mother wears the letter again."
      ]
    },
    {
      speaker: "NARRATOR",
      lines: [
        "Hester pins the letter back on. Pearl joins",
        "them, and sunlight reaches the forest floor."
      ]
    },
    {
      speaker: "NARRATOR",
      lines: [
        "They plan to leave after Dimmesdale's",
        "Election Day sermon. The holiday draws near."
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
    ctx.fillRect(x - 4, y - 12, 8, 7);

    ctx.fillStyle = "#a52f3b";
    ctx.fillRect(x - 6, y - 5, 12, 14);

    ctx.fillStyle = "#302820";
    ctx.fillRect(x - 5, y + 9, 4, 3);
    ctx.fillRect(x + 1, y + 9, 4, 3);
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

  function drawForest(ctx, time) {
    ctx.fillStyle = "#17251f";
    ctx.fillRect(0, 0, 320, 180);

    // Dense forest canopy
    ctx.fillStyle = "#263a2b";
    ctx.fillRect(0, 0, 320, 70);
    ctx.fillRect(18, 20, 75, 34);
    ctx.fillRect(111, 8, 74, 40);
    ctx.fillRect(217, 18, 88, 36);

    // Tree trunks
    ctx.fillStyle = "#101a16";
    ctx.fillRect(18, 35, 20, 94);
    ctx.fillRect(83, 48, 14, 77);
    ctx.fillRect(230, 40, 17, 88);
    ctx.fillRect(286, 30, 22, 100);

    // Forest floor
    ctx.fillStyle = "#514633";
    ctx.fillRect(0, 105, 320, 75);

    // Brook separating the banks
    ctx.fillStyle = "#3e6268";
    ctx.fillRect(0, 99, 320, 10);
    ctx.fillStyle = "#638087";
    ctx.fillRect(24, 101, 54, 2);
    ctx.fillRect(180, 105, 72, 2);

    // A little sunlight enters after Hester replaces the letter.
    if (pageIndex >= 4) {
      const glow = 0.08 + Math.sin(time * 0.002) * 0.025;
      ctx.fillStyle = `rgba(230, 211, 150, ${glow})`;
      ctx.beginPath();
      ctx.moveTo(122, 0);
      ctx.lineTo(181, 0);
      ctx.lineTo(230, 108);
      ctx.lineTo(155, 108);
      ctx.fill();

      ctx.beginPath();
      ctx.moveTo(226, 0);
      ctx.lineTo(271, 0);
      ctx.lineTo(289, 108);
      ctx.lineTo(235, 108);
      ctx.fill();
    }
  }

  function draw(ctx, time) {
    ctx.clearRect(0, 0, 320, 180);
    drawForest(ctx, time);

    const pearlX =
      pageIndex === 3 ? 258 :
      pageIndex >= 4 ? 204 :
      228;

    drawScaledCharacter(ctx, drawHester, 91, 91, 1.15, time);
    drawScaledCharacter(ctx, drawDimmesdale, 151, 91, 0.85, time);
    drawPearl(ctx, pearlX, 91);

    // Hide Hester's A while it is temporarily removed.
    if (pageIndex === 2 || pageIndex === 3) {
      ctx.fillStyle = "#353b43";
      ctx.fillRect(85, 94, 6, 8);
    }

    // Dialogue panel
    const page = pages[pageIndex];

    ctx.fillStyle = "rgba(12, 14, 17, 0.92)";
    ctx.fillRect(12, 111, 296, 69);

    ctx.textAlign = "left";
    ctx.textBaseline = "top";

    ctx.fillStyle = "#d45b50";
    ctx.font = "bold 8px monospace";
    ctx.fillText(page.speaker, 20, 118);

    ctx.fillStyle = "#fff2d2";
    ctx.font = "8px monospace";
    page.lines.forEach((line, index) => {
      ctx.fillText(line, 20, 134 + index * 11);
    });

    ctx.fillStyle = "#bdb49b";
    ctx.font = "7px monospace";
    ctx.fillText("ENTER / CLICK: CONTINUE     ESC: SKIP", 20, 169);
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