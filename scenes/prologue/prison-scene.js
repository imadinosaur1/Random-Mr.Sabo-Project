import { drawHester } from "../../components/sprite.js";

function drawRosebush(ctx, x, y) {
  // Leaves and thorny branches.
  ctx.fillStyle = "#263b2e";
  ctx.fillRect(x + 5, y + 8, 27, 12);
  ctx.fillRect(x, y + 12, 34, 8);
  ctx.fillRect(x + 10, y + 3, 4, 9);
  ctx.fillRect(x + 23, y + 5, 4, 8);

  ctx.fillStyle = "#3d5b3b";
  ctx.fillRect(x + 4, y + 9, 8, 5);
  ctx.fillRect(x + 17, y + 7, 9, 5);
  ctx.fillRect(x + 25, y + 12, 7, 5);

  // Red roses with small highlights.
  ctx.fillStyle = "#8e2630";
  ctx.fillRect(x + 5, y + 2, 7, 6);
  ctx.fillRect(x + 17, y, 8, 7);
  ctx.fillRect(x + 27, y + 5, 6, 6);

  ctx.fillStyle = "#d45b50";
  ctx.fillRect(x + 7, y + 3, 3, 2);
  ctx.fillRect(x + 19, y + 1, 3, 2);
  ctx.fillRect(x + 28, y + 6, 3, 2);
}

export function drawPrisonScene(ctx, time) {
  ctx.clearRect(0, 0, 320, 180);

  // Dark town square.
  ctx.fillStyle = "#252a25";
  ctx.fillRect(0, 0, 320, 180);

  // Ground.
  ctx.fillStyle = "#554a3a";
  ctx.fillRect(0, 103, 320, 77);

  // Prison exterior.
  ctx.fillStyle = "#343831";
  ctx.fillRect(72, 18, 176, 88);

  // Stone courses.
  ctx.fillStyle = "#45473e";
  for (let y = 24; y < 98; y += 12) {
    ctx.fillRect(78, y, 164, 1);
  }

  // Heavy prison doorway.
  ctx.fillStyle = "#211f1b";
  ctx.fillRect(128, 48, 64, 58);

  ctx.fillStyle = "#675039";
  ctx.fillRect(135, 54, 50, 52);

  ctx.fillStyle = "#29251f";
  ctx.fillRect(143, 60, 34, 46);

  // Townspeople watching from the square.
  ctx.fillStyle = "#181b19";
  ctx.fillRect(35, 82, 13, 28);
  ctx.fillRect(37, 74, 9, 9);

  ctx.fillRect(270, 84, 13, 26);
  ctx.fillRect(272, 76, 9, 9);

  //Rosebush outside prison
  drawRosebush(ctx, 90, 81);

  // Hester has stepped outside the prison door.
  ctx.save();
  drawHester(ctx, { x: 160, y: 94, moving: false }, time);
  ctx.restore();
}