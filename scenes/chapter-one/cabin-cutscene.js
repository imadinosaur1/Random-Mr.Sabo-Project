import { drawHester } from "../../components/sprite.js";

export function createCabinCutscene(canvas) {
  const pages = [
    {
      speaker: "NARRATOR",
      lines: [
        "Years pass at the lonely cottage by the shore.",
        "Pearl is now seven years old."
      ]
    },
    {
      speaker: "PEARL",
      lines: [
        "Mother, why do you wear the scarlet letter?"
      ]
    },
    {
      speaker: "NARRATOR",
      lines: [
        "Pearl is bright, curious, and unlike the other children."
      ]
    },
    {
      speaker: "NARRATOR",
      lines: [
        "Hester hears that the town's leaders may take Pearl from her."
      ]
    },
    {
      speaker: "HESTER",
      lines: [
        "I will speak to Governor Bellingham.",
        "I will ask him to let you stay with me."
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
    if (isActive) {
      advanceRequested = true;
    }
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
      isActive = false;
      finished = true;

      window.removeEventListener("keydown", handleKeyDown);
      canvas.removeEventListener("pointerdown", handlePointerDown);
    }
  }

  function drawPearl(ctx, x, y) {
    // Hair and face
    ctx.fillStyle = "#70482f";
    ctx.fillRect(x - 7, y - 19, 14, 12);

    ctx.fillStyle = "#d5a77e";
    ctx.fillRect(x - 4, y - 15, 8, 8);

    // Bright dress
    ctx.fillStyle = "#a52f3b";
    ctx.fillRect(x - 7, y - 7, 14, 18);
    ctx.fillRect(x - 9, y + 1, 18, 8);

    // Shoes
    ctx.fillStyle = "#302820";
    ctx.fillRect(x - 6, y + 11, 5, 4);
    ctx.fillRect(x + 2, y + 11, 5, 4);
  }

  function draw(ctx, time) {
    ctx.clearRect(0, 0, 320, 180);

    const page = pages[pageIndex] ?? pages[pages.length - 1];

    // Cottage walls and floor
    ctx.fillStyle = "#51483b";
    ctx.fillRect(0, 0, 320, 112);

    ctx.fillStyle = "#69563e";
    ctx.fillRect(0, 112, 320, 68);

    // Shore visible through the window
    ctx.fillStyle = "#302c29";
    ctx.fillRect(18, 17, 74, 55);

    ctx.fillStyle = "#87918a";
    ctx.fillRect(23, 22, 64, 45);

    ctx.fillStyle = "#657c83";
    ctx.fillRect(23, 45, 64, 22);

    ctx.fillStyle = "#302c29";
    ctx.fillRect(53, 22, 4, 45);
    ctx.fillRect(23, 42, 64, 4);

    // Needlework table and scarlet cloth
    ctx.fillStyle = "#493a2c";
    ctx.fillRect(218, 93, 76, 7);
    ctx.fillRect(225, 100, 5, 25);
    ctx.fillRect(281, 100, 5, 25);

    ctx.fillStyle = "#a52f3b";
    ctx.fillRect(238, 84, 27, 9);

    // Hester and Pearl
    const hesterPose = {
  x: 112,
  y: 111,
  moving: false,
  facing: "down"
};

ctx.save();
ctx.translate(hesterPose.x, hesterPose.y);
ctx.scale(1.5, 1.5);
ctx.translate(-hesterPose.x, -hesterPose.y);
drawHester(ctx, hesterPose, time);
ctx.restore();

    ctx.save();
ctx.translate(172, 127);
ctx.scale(0.8, 0.8);
ctx.translate(-172, -127);
drawPearl(ctx, 172, 112);
ctx.restore();

    // Dialogue textbox
    ctx.save();
    ctx.globalAlpha = 1;
    ctx.textAlign = "left";
    ctx.textBaseline = "top";

    ctx.fillStyle = "rgba(15, 17, 15, 0.72)";
    ctx.fillRect(16, 111, 288, 65);

    // Speaker
    ctx.fillStyle = "#ff6b60";
    ctx.font = "bold 9px monospace";
    ctx.textBaseline = "top";
    ctx.fillText(page.speaker, 24, 118);

    // Wrap dialogue to stay within the textbox
    ctx.fillStyle = "#fff2d2";
    ctx.font = "8px monospace";

    const maxTextWidth = 256;
    const wrappedLines = [];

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

      if (line) {
        wrappedLines.push(line);
      }
    }

    wrappedLines.slice(0, 3).forEach((line, index) => {
      ctx.fillText(line, 24, 133 + index * 9);
    });

    // Continue prompt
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