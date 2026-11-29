import { drawHester } from "../../components/sprite.js";

function drawOfficial(ctx, x, feetY, coatColor) {
  // Cap and face.
  ctx.fillStyle = "#292721";
  ctx.fillRect(x - 5, feetY - 23, 10, 4);

  ctx.fillStyle = "#d5a77e";
  ctx.fillRect(x - 3, feetY - 19, 6, 7);

  // Formal coat and legs.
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
}

export function drawScaffoldHearingScene(ctx) {
  ctx.clearRect(0, 0, 320, 180);

  // Sky and town square.
  ctx.fillStyle = "#30362f";
  ctx.fillRect(0, 0, 320, 180);

  ctx.fillStyle = "#554a3a";
  ctx.fillRect(0, 101, 320, 79);

  // Meeting-house behind the scaffold.
  ctx.fillStyle = "#282b27";
  ctx.fillRect(79, 5, 162, 8);
  ctx.fillRect(65, 13, 190, 8);
  ctx.fillRect(51, 21, 218, 65);

  ctx.fillStyle = "#41443c";
  ctx.fillRect(58, 27, 204, 58);

  // Tall meeting-house windows.
  ctx.fillStyle = "#252a25";
  ctx.fillRect(77, 31, 17, 31);
  ctx.fillRect(226, 31, 17, 31);

  // Officials stand inside the balcony.
  drawOfficial(ctx, 111, 51, "#3e4846");
  drawOfficial(ctx, 139, 51, "#493b32");
  drawDimmesdale(ctx, 207, 51);
  drawOfficial(ctx, 235, 51, "#3e4846");

  // Balcony floor and front railing.
  ctx.fillStyle = "#75563a";
  ctx.fillRect(56, 52, 208, 5);
  ctx.fillRect(57, 37, 5, 17);
  ctx.fillRect(258, 37, 5, 17);
  ctx.fillRect(57, 37, 206, 4);
  ctx.fillRect(57, 49, 206, 4);

  for (let x = 75; x < 258; x += 20) {
    ctx.fillRect(x, 40, 3, 10);
  }

  // Scaffold platform below the balcony.
  ctx.fillStyle = "#654b34";
  ctx.fillRect(73, 84, 174, 7);
  ctx.fillRect(83, 91, 7, 25);
  ctx.fillRect(230, 91, 7, 25);

  // Steps up to the platform.
  ctx.fillRect(57, 100, 16, 5);
  ctx.fillRect(62, 95, 16, 5);
  ctx.fillRect(67, 90, 16, 5);

  // Onlookers in the square.
  ctx.fillStyle = "#181b19";
  ctx.fillRect(18, 91, 12, 20);
  ctx.fillRect(20, 84, 8, 8);
  ctx.fillRect(286, 91, 12, 20);
  ctx.fillRect(288, 84, 8, 8);

  // Hester stands on the scaffold beneath the officials.
  ctx.save();
  drawHester(ctx, { x: 160, y: 73, moving: false }, 0);
  ctx.restore();
}