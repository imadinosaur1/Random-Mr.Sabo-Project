export function createInteractionSystem({ defaultRadius = 24 } = {}) {
  let targets = [];
  let nearbyTarget = null;
  let interactWasDown = false;

  function setTargets(nextTargets) {
    targets = nextTargets;
    nearbyTarget = null;
    interactWasDown = false;
  }

  function update(player, interactIsDown) {
    let nearest = null;
    let nearestDistance = Infinity;

    for (const target of targets) {
      if (target.enabled === false) continue;

      const dx = target.x - player.x;
      const dy = target.y - player.y;
      const distanceSquared = dx * dx + dy * dy;
      const radius = target.radius ?? defaultRadius;

      if (
        distanceSquared <= radius * radius &&
        distanceSquared < nearestDistance
      ) {
        nearest = target;
        nearestDistance = distanceSquared;
      }
    }

    nearbyTarget = nearest;

    // Trigger once per key press, not once per frame while E is held.
    const justPressed = interactIsDown && !interactWasDown;
    interactWasDown = interactIsDown;

    if (justPressed && nearbyTarget) {
      nearbyTarget.onInteract?.(nearbyTarget);
    }
  }

  function drawPrompt(ctx) {
    if (!nearbyTarget) return;

    const action =
      nearbyTarget.action ??
      (nearbyTarget.type === "person" ? "TALK TO" : "EXAMINE");

    const label = `${action} ${nearbyTarget.name ?? ""}`.trim();

    ctx.save();

    ctx.fillStyle = "rgba(15, 17, 15, 0.9)";
    ctx.fillRect(8, 146, 304, 26);

    ctx.fillStyle = "#8e2630";
    ctx.fillRect(14, 151, 19, 16);

    ctx.fillStyle = "#fff2d2";
    ctx.textAlign = "center";
    ctx.textBaseline = "top";
    ctx.font = "bold 10px monospace";
    ctx.fillText("E", 23, 154);

    ctx.textAlign = "left";
    ctx.font = "8px monospace";
    ctx.fillText(label, 40, 155);

    ctx.restore();
  }

  return {
    setTargets,
    update,
    drawPrompt,

    get nearbyTarget() {
      return nearbyTarget;
    }
  };
}