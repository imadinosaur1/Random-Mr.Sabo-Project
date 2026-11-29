import { drawHester } from "../../components/sprite.js";

function drawOfficial(ctx, x, feetY, coatColor) {
  // Head and cap.
  ctx.fillStyle = "#d5a77e";
  ctx.fillRect(x - 3, feetY - 19, 6, 7);

  ctx.fillStyle = "#292721";
  ctx.fillRect(x - 5, feetY - 22, 10, 4);

  // Coat and legs.
  ctx.fillStyle = coatColor;
  ctx.fillRect(x - 5, feetY - 12, 10, 12);

  ctx.fillStyle = "#242522";
  ctx.fillRect(x - 4, feetY, 3, 3);
  ctx.fillRect(x + 1, feetY, 3, 3);
}

function drawDimmesdale(ctx, x, feetY) {
  // Minister's cap and face.
  ctx.fillStyle = "#171918";
  ctx.fillRect(x - 5, feetY - 23, 10, 5);

  ctx.fillStyle = "#d5a77e";
  ctx.fillRect(x - 3, feetY - 19, 6, 7);

  // Dark minister's clothes and pale collar.
  ctx.fillStyle = "#24262a";
  ctx.fillRect(x - 6, feetY - 12, 12, 12);

  ctx.fillStyle = "#eee2c8";
  ctx.fillRect(x - 3, feetY - 13, 6, 3);

  ctx.fillStyle = "#171918";
  ctx.fillRect(x - 4, feetY, 3, 3);
  ctx.fillRect(x + 1, feetY, 3, 3);
}

export function drawScaffoldHearingScene(ctx) {
  ctx.clearRect(0, 0, 320, 180);

  // Town square and distant buildings.
  ctx.fillStyle = "#30362f";
  ctx.fillRect(0, 0, 320, 180);

  ctx.fillStyle = "#414238";
  ctx.fillRect(0, 24, 72, 78);
  ctx.fillRect(248, 30, 72, 72);

  ctx.fillStyle = "#252a25";
  ctx.fillRect(12, 45, 15, 18);
  ctx.fillRect(46, 45, 15, 18);
  ctx.fillRect(266, 50, 15, 18);
  ctx.fillRect(296, 50, 15, 18);

  // Ground beneath the scaffold.
  ctx.fillStyle = "#554a3a";
  ctx.fillRect(0, 103, 320, 77);

  // Raised scaffold and steps.
  ctx.fillStyle = "#654b34";
  ctx.fillRect(48, 81, 224, 8);
  ctx.fillRect(59, 89, 8, 27);
  ctx.fillRect(253, 89, 8, 27);

  ctx.fillRect(32, 97, 16, 5);
  ctx.fillRect(37, 92, 16, 5);
  ctx.fillRect(42, 87, 16, 5);

  // Rear railing.
  ctx.fillStyle = "#75563a";
  ctx.fillRect(64, 59, 5, 22);
  ctx.fillRect(250, 59, 5, 22);
  ctx.fillRect(64, 59, 191, 4);

  // Town officials stand above Hester on the platform.
  drawOfficial(ctx, 105, 78, "#3e4846");
  drawOfficial(ctx, 132, 78, "#493b32");
  drawDimmesdale(ctx, 211, 78);

  // Hester stands at the front of the scaffold.
  ctx.save();
  drawHester(ctx, { x: 166, y: 74, moving: false }, 0);
  ctx.restore();

  // Crowd gathered below.
  ctx.fillStyle = "#181b19";
  ctx.fillRect(18, 102, 12, 15);
  ctx.fillRect(20, 96, 8, 7);
  ctx.fillRect(282, 102, 12, 15);
  ctx.fillRect(284, 96, 8, 7);
}