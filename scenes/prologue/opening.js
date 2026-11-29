import { drawPrisonScene } from "./prison-scene.js";
import { drawScaffoldEscortScene } from "./scaffold-escort-scene.js";

export function createOpeningScene(canvas) {
  const pages = [
    {
      heading: "NARRATOR",
      lines: ["The prison door opens onto a waiting crowd."]
    },
    {
      heading: "BEADLE",
      lines: ["This way, Hester Prynne."]
    },
    {
      heading: "TOWNSPERSON",
      lines: ["They are taking her to the scaffold."]
    },
    {
      heading: "HESTER",
      lines: ["Stay close, Pearl. Keep walking with me."]
    },
    {
      heading: "NARRATOR",
      lines: [
        "The crowd watches as Hester approaches the platform."
      ]
    }
  ];

  let pageIndex = 0;
  let scenePart = "prison";
  let sceneStartTime = null;
  let advanceRequested = false;
  let finished = false;

  function removeListeners() {
    window.removeEventListener("keydown", handleKeyDown);
    canvas.removeEventListener("pointerdown", handlePointerDown);
  }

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

  window.addEventListener("keydown", handleKeyDown);
  canvas.addEventListener("pointerdown", handlePointerDown);

  function update() {
    if (!advanceRequested || finished) return;

    advanceRequested = false;
    pageIndex++;

    // After the opening narration, cut from the prison to the escort.
    if (pageIndex === 1) {
      scenePart = "escort";
      sceneStartTime = null;
    }

    if (pageIndex >= pages.length) {
      finished = true;
      removeListeners();
    }
  }

  function drawCaption(ctx) {
    const page = pages[pageIndex];
    if (!page) return;

    ctx.fillStyle = "rgba(15, 17, 15, 0.75)";
    ctx.fillRect(0, 116, 320, 64);

    ctx.globalAlpha = 1;
    ctx.textAlign = "left";
    ctx.textBaseline = "top";

    ctx.fillStyle = "#ff6b60";
    ctx.font = "bold 12px monospace";
    ctx.fillText(page.heading, 12, 123);

    ctx.fillStyle = "#fff2d2";
    ctx.font = "10px monospace";
    page.lines.forEach((line, index) => {
      ctx.fillText(line, 12, 139 + index * 12);
    });

    ctx.font = "8px monospace";
    ctx.fillText("ENTER / CLICK: CONTINUE     ESC: SKIP", 12, 169);
  }

  function draw(ctx, time) {
    if (sceneStartTime === null) {
      sceneStartTime = time;
    }

    if (scenePart === "prison") {
      drawPrisonScene(ctx, time);
    } else {
      const elapsedMs = time - sceneStartTime;
      drawScaffoldEscortScene(ctx, elapsedMs);
    }

    drawCaption(ctx);
  }

  return {
    update,
    draw,
    get finished() {
      return finished;
    }
  };
}