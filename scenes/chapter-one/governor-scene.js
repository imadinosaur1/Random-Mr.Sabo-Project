import { drawHester } from "../../components/sprite.js";

export function createGovernorScene(canvas) {
  const pages = [
    {
      speaker: "NARRATOR",
      lines: [
        "Hester arrives at the Governor's mansion with Pearl.",
        "She has come to ask that Pearl remain in her care."
      ]
    },
    {
      speaker: "GOVERNOR BELLINGHAM",
      lines: [
        "The magistrates question whether Hester should raise Pearl."
      ]
    },
    {
      speaker: "REVEREND WILSON",
      lines: [
        "Pearl, who made you?"
      ]
    },
    {
      speaker: "PEARL",
      lines: [
        "Mother says she picked me from the rosebush",
        "beside the prison door."
      ]
    },
    {
      speaker: "NARRATOR",
      lines: [
        "The Governor doubts Hester's ability to guide Pearl."
      ]
    },
    {
      speaker: "REVEREND DIMMESDALE",
      lines: [
        "Pearl is Hester's strongest bond to goodness.",
        "Let mother and child remain together."
      ]
    },
    {
      speaker: "NARRATOR",
      lines: [
        "The Governor relents. Hester and Pearl leave together."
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
      isActive = false;
      finished = true;

      window.removeEventListener("keydown", handleKeyDown);
      canvas.removeEventListener("pointerdown", handlePointerDown);
    }
  }

  function drawPearl(ctx, x, y) {
    ctx.fillStyle = "#70482f";
    ctx.fillRect(x - 7, y - 19, 14, 12);

    ctx.fillStyle = "#d5a77e";
    ctx.fillRect(x - 4, y - 15, 8, 8);

    ctx.fillStyle = "#a52f3b";
    ctx.fillRect(x - 7, y - 7, 14, 18);
    ctx.fillRect(x - 9, y + 1, 18, 8);

    ctx.fillStyle = "#302820";
    ctx.fillRect(x - 6, y + 11, 5, 4);
    ctx.fillRect(x + 2, y + 11, 5, 4);
  }

  function drawOfficial(ctx, x, y, coatColor) {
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

  function draw(ctx, time) {
    ctx.clearRect(0, 0, 320, 180);

    const page = pages[pageIndex] ?? pages[pages.length - 1];

    // Mansion hall: paneled walls and wooden floor.
    ctx.fillStyle = "#594735";
    ctx.fillRect(0, 0, 320, 112);

    ctx.fillStyle = "#493a2c";
    ctx.fillRect(0, 112, 320, 68);

    for (let x = 12; x < 320; x += 28) {
      ctx.fillStyle = "#715a40";
      ctx.fillRect(x, 12, 2, 92);
    }

    for (let y = 122; y < 180; y += 18) {
      ctx.fillStyle = "#5a4734";
      ctx.fillRect(0, y, 320, 2);
    }

    // Tall window and garden beyond it.
    ctx.fillStyle = "#302820";
    ctx.fillRect(18, 18, 48, 68);

    ctx.fillStyle = "#91a08a";
    ctx.fillRect(23, 23, 38, 58);

    ctx.fillStyle = "#54734e";
    ctx.fillRect(23, 61, 38, 20);

    ctx.fillStyle = "#302820";
    ctx.fillRect(41, 23, 3, 58);
    ctx.fillRect(23, 50, 38, 3);

    // Governor's armor displayed in the hall.
    ctx.fillStyle = "#b8b6a5";
    ctx.fillRect(276, 38, 16, 35);
    ctx.fillRect(271, 45, 26, 5);
    ctx.fillRect(273, 73, 7, 18);
    ctx.fillRect(288, 73, 7, 18);

    // Hester and Pearl face the Governor and the officials.
    ctx.save();
    ctx.translate(92, 111);
    ctx.scale(1.4, 1.4);
    ctx.translate(-92, -111);
    drawHester(ctx, {
      x: 92,
      y: 111,
      moving: false,
      facing: "right"
    }, time);
    ctx.restore();

    ctx.save();
    ctx.translate(142, 126);
    ctx.scale(0.8, 0.8);
    ctx.translate(-142, -126);
    drawPearl(ctx, 142, 111);
    ctx.restore();

    drawOfficial(ctx, 205, 104, "#514239"); // Governor
    drawOfficial(ctx, 238, 104, "#393c39"); // Reverend Wilson
    drawOfficial(ctx, 270, 104, "#514239"); // Dimmesdale

    // Dialogue panel.
    ctx.save();
    ctx.globalAlpha = 1;
    ctx.textAlign = "left";
    ctx.textBaseline = "top";

    ctx.fillStyle = "rgba(15, 17, 15, 0.78)";
    ctx.fillRect(16, 111, 288, 65);

    ctx.fillStyle = "#ff6b60";
    ctx.font = "bold 9px monospace";
    ctx.fillText(page.speaker, 24, 118);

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