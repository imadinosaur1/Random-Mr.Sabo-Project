export function drawHester(ctx, player, time) {
  function pixel(x, y, width, height, color) {
    ctx.fillStyle = color;
    ctx.fillRect(Math.round(x), Math.round(y), width, height);
  }

  const x = Math.round(player.x);
  const y = Math.round(player.y);
  const bob = player.moving ? (Math.sin(time * 0.018) | 0) : 0;

  // Shadow, auburn hair, face, dress, and scarlet letter.
  pixel(x - 5, y + 6 + bob, 11, 3, "#20271f");
  pixel(x - 4, y - 7 + bob, 8, 5, "#713d2b");
  pixel(x - 5, y - 4 + bob, 10, 4, "#9b5634");
  pixel(x - 3, y - 3 + bob, 6, 4, "#e1b88a");
  pixel(x - 4, y + 1 + bob, 9, 9, "#353b43");
  pixel(x - 5, y + 2 + bob, 11, 5, "#45434a");
  pixel(x - 4, y + 4 + bob, 2, 5, "#8e2630");
  pixel(x - 3, y + 4 + bob, 1, 3, "#c84a46");

  const step = player.moving && Math.floor(time / 130) % 2;
  pixel(x - 4, y + 10 + bob, 3, 2, "#282c30");
  pixel(x + (step ? 2 : 1), y + 10 + bob, 3, 2, "#282c30");
}

export function drawDimmesdale(ctx, player, time = 0) {
  const x = Math.round(player.x);
  const y = Math.round(player.y);
  const facing = player.facing ?? "down";
  const step = player.moving ? Math.floor(time / 140) % 2 : 0;

  ctx.save();

  // Ground shadow
  ctx.fillStyle = "rgba(15, 15, 15, 0.35)";
  ctx.fillRect(x - 8, y + 11, 16, 3);

  // Legs and shoes
  ctx.fillStyle = "#242522";
  ctx.fillRect(x - 6, y + 6, 5, 7 + (step ? 1 : 0));
  ctx.fillRect(x + 1, y + 6, 5, 7 + (step ? 0 : 1));

  // Dark minister's coat
  ctx.fillStyle = "#292b30";
  ctx.fillRect(x - 8, y - 8, 16, 16);
  ctx.fillRect(x - 6, y + 7, 12, 3);

  // Coat highlights
  ctx.fillStyle = "#3c3d40";
  ctx.fillRect(x - 6, y - 6, 3, 11);
  ctx.fillRect(x + 3, y - 6, 3, 8);

  // Pale hands held near his heart
  ctx.fillStyle = "#d5a77e";
  ctx.fillRect(x - 5, y - 1, 4, 4);

  // White minister's collar
  ctx.fillStyle = "#eee2c8";
  ctx.fillRect(x - 5, y - 10, 10, 3);
  ctx.fillRect(x - 2, y - 7, 4, 3);

  // Head, hair, and face change slightly with facing direction
  if (facing === "up") {
    // Back of his head
    ctx.fillStyle = "#292721";
    ctx.fillRect(x - 6, y - 20, 12, 12);
    ctx.fillRect(x - 4, y - 22, 8, 3);
  } else {
    // Hair
    ctx.fillStyle = "#292721";
    ctx.fillRect(x - 6, y - 21, 12, 5);
    ctx.fillRect(x - 7, y - 18, 3, 7);
    ctx.fillRect(x + 4, y - 18, 3, 7);

    // Face
    ctx.fillStyle = "#d5a77e";
    ctx.fillRect(x - 4, y - 17, 8, 9);

    // Eyes
    ctx.fillStyle = "#302820";
    if (facing === "left") {
      ctx.fillRect(x - 4, y - 14, 2, 2);
    } else if (facing === "right") {
      ctx.fillRect(x + 2, y - 14, 2, 2);
    } else {
      ctx.fillRect(x - 3, y - 14, 2, 2);
      ctx.fillRect(x + 1, y - 14, 2, 2);
    }
  }

  ctx.restore();
}