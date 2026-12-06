import {
  drawHester,
  drawDimmesdale
} from "../../components/sprite.js";

export function createMidnightScaffoldCutscene(canvas) {
  const pages = [
    {
      speaker: "NARRATOR",
      lines: [
        "Dimmesdale climbs the scaffold. Hester and Pearl",
        "stand with him beneath the night sky."
      ],
      meteor: false
    },
    {
      speaker: "NARRATOR",
      lines: [
        "A bright meteor tears across the sky,",
        "lighting the town below."
      ],
      meteor: true
    },
    {
      speaker: "NARRATOR",
      lines: [
        "For one brief moment, the three are together",
        "beneath the light in the sky."
      ],
      meteor: true,
      flash: true
    }
  ];

  let pageIndex = 0;
  let pageStartedAt = 0;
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
    pageStartedAt = performance.now();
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
    pageStartedAt = performance.now();

    if (pageIndex >= pages.length) {
      pageIndex = pages.length - 1;
      finish();
    }
  }

  function drawPearl(ctx, x, y) {
    ctx.fillStyle = "#70482f";
    ctx.fillRect(x - 6, y - 17, 12, 9);

    ctx.fillStyle = "#d5a77e";
    ctx.fillRect(x - 4, y - 13, 8, 8);

    ctx.fillStyle = "#a52f3b";
    ctx.fillRect(x - 7, y - 5, 14, 16);

    ctx.fillStyle = "#302820";
    ctx.fillRect(x - 5, y + 11, 4, 3);
    ctx.fillRect(x + 1, y + 11, 4, 3);
  }

  function drawTownSilhouette(ctx) {
    ctx.fillStyle = "#101725";
    ctx.fillRect(0, 0, 320, 180);

    // Stars
    ctx.fillStyle = "#c9c4ad";
    [
      [24, 20], [52, 41], [93, 17], [137, 32],
      [184, 18], [248, 36], [292, 15]
    ].forEach(([x, y]) => ctx.fillRect(x, y, 2, 2));

    // Church and rooftops in the distance
    ctx.fillStyle = "#202635";
    ctx.fillRect(0, 91, 320, 43);
    ctx.fillRect(20, 76, 48, 58);
    ctx.fillRect(72, 84, 55, 50);
    ctx.fillRect(217, 79, 39, 55);
    ctx.fillRect(261, 88, 59, 46);

    // Meetinghouse tower and roof
    ctx.fillStyle = "#171e2d";
    ctx.fillRect(130, 67, 60, 67);
    ctx.fillRect(143, 47, 34, 25);
    ctx.fillRect(153, 31, 14, 20);
  }

  function drawMeteor(ctx, time, page) {
    if (!page.meteor) return;

    const progress = Math.min(1, (time - pageStartedAt) / 1100);
    const headX = 305 - progress * 270;
    const headY = 22 + progress * 53;

    ctx.save();
    ctx.lineCap = "square";

    // Long glowing tail
    ctx.strokeStyle = "#b94c43";
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(headX + 36, headY - 19);
    ctx.lineTo(headX, headY);
    ctx.stroke();

    ctx.strokeStyle = "#fff0bd";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(headX + 26, headY - 14);
    ctx.lineTo(headX, headY);
    ctx.stroke();

    // Bright meteor head
    ctx.fillStyle = "#fff8d8";
    ctx.fillRect(headX - 3, headY - 3, 7, 7);

    if (page.flash && progress > 0.65) {
      const brightness = 0.16 * (1 - Math.abs(progress - 0.82) / 0.18);
      ctx.fillStyle = `rgba(255, 235, 180, ${Math.max(0, brightness)})`;
      ctx.fillRect(0, 0, 320, 135);
    }

    ctx.restore();
  }

  function drawScaledSprite(ctx, drawFunction, x, y, scale, time) {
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

    const page = pages[pageIndex];

    drawTownSilhouette(ctx);
    drawMeteor(ctx, time, page);

    // Scaffold platform and supports
    ctx.fillStyle = "#493426";
    ctx.fillRect(36, 119, 248, 8);
    ctx.fillRect(49, 127, 8, 12);
    ctx.fillRect(263, 127, 8, 12);

    ctx.fillStyle = "#715238";
    ctx.fillRect(47, 113, 226, 6);
    ctx.fillRect(58, 108, 204, 5);

    // Dimmesdale, Hester, and Pearl together on the platform
    drawScaledSprite(ctx, drawHester, 94, 108, 1.35, time);
    drawScaledSprite(ctx, drawDimmesdale, 160, 108, 1.0, time);

    ctx.save();
    ctx.translate(226, 108);
    ctx.scale(0.85, 0.85);
    ctx.translate(-226, -108);
    drawPearl(ctx, 226, 108);
    ctx.restore();

    // Dialogue panel
    ctx.fillStyle = "rgba(12, 14, 20, 0.92)";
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