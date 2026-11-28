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