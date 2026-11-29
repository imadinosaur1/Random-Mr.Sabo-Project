import { drawPrisonScene } from "./prison-scene.js";
import { drawScaffoldEscortScene } from "./scaffold-escort-scene.js";
import { drawScaffoldHearingScene } from "./scaffold-scene.js";

export function createOpeningScene(canvas) {
 const pages = [
  { scene: "prison", heading: "NARRATOR", lines: ["The prison door opens onto a waiting crowd."] },
  { scene: "escort", heading: "BEADLE", lines: ["This way, Hester Prynne."] },
  { scene: "escort", heading: "TOWNSPERSON", lines: ["They are taking her to the scaffold."] },
  { scene: "hearing", heading: "NARRATOR", lines: ["The town officials stand above Hester."] },
  { scene: "hearing", heading: "DIMMESDALE", lines: ["Hester, reveal the man who shared your sin."] },
  {
    scene: "hearing",
    heading: "DIMMESDALE",
    lines: [
      "Let him step down from his high place",
      "and stand beside you, rather than hide."
    ]
  },
  { scene: "hearing", heading: "HESTER", lines: ["I will not name him."] },
  { scene: "hearing", heading: "NARRATOR", lines: ["The minister's plea carries a secret of its own."] }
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
  const page = pages[pageIndex] ?? pages[pages.length - 1];

  if (page.scene === "prison") {
    drawPrisonScene(ctx, time);
  } else if (page.scene === "escort") {
    if (sceneStartTime === null) sceneStartTime = time;
    drawScaffoldEscortScene(ctx, time - sceneStartTime);
  } else {
    drawScaffoldHearingScene(ctx);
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