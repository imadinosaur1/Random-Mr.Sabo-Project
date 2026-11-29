import { drawHester } from "../../components/sprite.js";

export function createOpeningScene(canvas) {
  const pages = [
    {
      heading: "BOSTON",
      lines: [
        "A crowd has gathered outside the prison.",
        "They believe they already know Hester Prynne's story."
      ]
    },
    {
      heading: "THE PRISON DOOR OPENS",
      lines: [
        "Hester steps into the square with Pearl in her arms.",
        "The scarlet letter shines against her dress."
      ]
    },
    {
      heading: "A STORY BEGINS",
      lines: [
        "The town sees a symbol.",
        "Hester is more than what it says about her.",
        "She keeps walking."
      ]
    }
  ];

  let pageIndex = 0;
  let advanceRequested = false;
  let finished = false;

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
    ctx.clearRect(0, 0, 320, 180);

    // Night-dark town square and prison.
    ctx.fillStyle = "#252a25";
    ctx.fillRect(0, 0, 320, 180);

    ctx.fillStyle = "#554a3a";
    ctx.fillRect(0, 103, 320, 77);

    ctx.fillStyle = "#343831";
    ctx.fillRect(72, 18, 176, 88);

    // Prison wall details.
    ctx.fillStyle = "#45473e";
    for (let y = 24; y < 98; y += 12) {
      ctx.fillRect(78, y, 164, 1);
    }

    // Prison door.
    ctx.fillStyle = "#211f1b";
    ctx.fillRect(128, 48, 64, 58);
    ctx.fillStyle = "#675039";
    ctx.fillRect(135, 54, 50, 52);
    ctx.fillStyle = "#29251f";
    ctx.fillRect(143, 60, 34, 46);

    // Watching townspeople as simple silhouettes.
    ctx.fillStyle = "#181b19";
    ctx.fillRect(35, 82, 13, 28);
    ctx.fillRect(37, 74, 9, 9);
    ctx.fillRect(270, 84, 13, 26);
    ctx.fillRect(272, 76, 9, 9);

    // Hester stands before the prison.
    drawHester(ctx, { x: 160, y: 94, moving: false }, time);

    // Caption panel.
    const page = pages[pageIndex] ?? pages[pages.length - 1];

    ctx.fillStyle = "rgba(15, 17, 15, 0.94)";
    ctx.fillRect(0, 116, 320, 64);

    ctx.fillStyle = "#d45b50";
    ctx.font = "bold 8px monospace";
    ctx.textBaseline = "top";
    ctx.fillText(page.heading, 12, 123);

    ctx.fillStyle = "#fff2d2";
    ctx.font = "8px monospace";

    page.lines.forEach((line, index) => {
      ctx.fillText(line, 12, 137 + index * 10);
    });

    ctx.fillStyle = "#bdb49b";
    ctx.font = "7px monospace";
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