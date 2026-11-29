import { drawHester } from "../../components/sprite.js";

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

  // Hester has stepped outside the prison door.
  ctx.save();
  drawHester(ctx, { x: 108, y: 94, moving: false }, time);
  ctx.restore();
}