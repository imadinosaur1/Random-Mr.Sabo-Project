export function createDialogueSystem(canvas) {
  let entries = [];
  let entryIndex = 0;
  let active = false;
  let advanceRequested = false;
  let onComplete = null;

  function handleKeyDown(event) {
    if (!active) return;

    if (["Enter", " ", "ArrowRight"].includes(event.key)) {
      event.preventDefault();
      advanceRequested = true;
    }
  }

  function handlePointerDown() {
    if (active) {
      advanceRequested = true;
    }
  }

  window.addEventListener("keydown", handleKeyDown);
  canvas.addEventListener("pointerdown", handlePointerDown);

  function start(dialogueEntries, completionCallback = null) {
    if (!dialogueEntries?.length) return;

    entries = dialogueEntries;
    entryIndex = 0;
    advanceRequested = false;
    onComplete = completionCallback;
    active = true;
  }

  function update() {
    if (!active || !advanceRequested) return;

    advanceRequested = false;
    entryIndex++;

    if (entryIndex >= entries.length) {
      active = false;

      const callback = onComplete;
      onComplete = null;
      callback?.();
    }
  }

  function wrapText(ctx, text, maxWidth) {
    const words = text.split(/\s+/);
    const lines = [];
    let line = "";

    for (const word of words) {
      const candidate = line ? `${line} ${word}` : word;

      if (ctx.measureText(candidate).width > maxWidth && line) {
        lines.push(line);
        line = word;
      } else {
        line = candidate;
      }
    }

    if (line) lines.push(line);
    return lines;
  }

  function draw(ctx) {
    if (!active) return;

    const entry = entries[entryIndex];
    if (!entry) return;

    ctx.save();

    // Dialogue box.
    ctx.fillStyle = "rgba(15, 17, 15, 0.96)";
    ctx.fillRect(8, 112, 304, 60);
    ctx.strokeStyle = "#897654";
    ctx.strokeRect(8, 112, 304, 60);

    ctx.textAlign = "left";
    ctx.textBaseline = "top";

    // Speaker name.
    ctx.fillStyle = "#d45b50";
    ctx.font = "bold 9px monospace";
    ctx.fillText(entry.speaker ?? "", 16, 119);

    // Dialogue text, wrapped to fit the box.
    ctx.fillStyle = "#fff2d2";
    ctx.font = "9px monospace";

    const lines = wrapText(ctx, entry.text ?? "", 286).slice(0, 3);
    lines.forEach((line, index) => {
      ctx.fillText(line, 16, 133 + index * 10);
    });

    ctx.fillStyle = "#bdb49b";
    ctx.font = "7px monospace";
    ctx.fillText("ENTER / CLICK: CONTINUE", 176, 161);

    ctx.restore();
  }

  return {
    start,
    update,
    draw,

    get active() {
      return active;
    }
  };
}