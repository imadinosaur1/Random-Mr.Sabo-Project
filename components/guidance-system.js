export function createGuidanceSystem() {
  let targets = new Map();
  let objective = null;

  function setTargets(interactables) {
    targets = new Map(interactables.map((target) => [target.id, target]));
  }

  function setObjective(nextObjective) {
    objective = nextObjective;
  }

  function completeObjective(id) {
    if (objective?.id === id) {
      objective = null;
    }
  }

  function drawMarker(ctx, time) {
    if (!objective?.targetId) return;

    const target = targets.get(objective.targetId);
    if (!target) return;

    const bob = Math.round(Math.sin(time / 180));
    const x = Math.round(target.x);
    const y = Math.round(target.y - 22 + bob);

    ctx.save();

    // Small downward-pointing scarlet marker.
    ctx.fillStyle = "#fff2d2";
    ctx.fillRect(x - 3, y, 7, 2);
    ctx.fillRect(x - 2, y + 2, 5, 2);
    ctx.fillRect(x - 1, y + 4, 3, 2);
    ctx.fillRect(x, y + 6, 1, 2);

    ctx.fillStyle = "#a9363d";
    ctx.fillRect(x - 2, y + 1, 5, 2);
    ctx.fillRect(x - 1, y + 3, 3, 2);
    ctx.fillRect(x, y + 5, 1, 2);

    ctx.restore();
  }

  function drawHUD(ctx) {
    if (!objective) return;

    ctx.save();

    // Upper-right objective panel.
    ctx.fillStyle = "rgba(15, 17, 15, 0.88)";
    ctx.fillRect(120, 8, 192, 30);

    ctx.fillStyle = "#d45b50";
    ctx.font = "bold 6px monospace";
    ctx.textAlign = "left";
    ctx.textBaseline = "top";
    ctx.fillText("CURRENT OBJECTIVE", 128, 12);

    ctx.fillStyle = "#fff2d2";
    ctx.font = "8px monospace";
    ctx.fillText(objective.text, 128, 23, 176);

    ctx.restore();
  }

  return {
    setTargets,
    setObjective,
    completeObjective,
    drawMarker,
    drawHUD,

    get objective() {
      return objective;
    }
  };
}