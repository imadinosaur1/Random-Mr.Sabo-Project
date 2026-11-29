import { drawHester } from "../../components/sprite.js";

export function drawScaffoldEscortScene(ctx, elapsedMs) {
  const duration = 3500;
  const progress = Math.min(elapsedMs / duration, 1);
  const hesterX = Math.round(58 + progress * 110);
  const beadleX = hesterX + 17;
  const walking = progress < 1;
  const step = walking && Math.floor(elapsedMs / 140) % 2;

  ctx.clearRect(0, 0, 320, 180);

  // Town square and distant buildings.
  ctx.fillStyle = "#30362f";
  ctx.fillRect(0, 0, 320, 180);

  ctx.fillStyle = "#414238";
  ctx.fillRect(0, 28, 78, 74);
  ctx.fillRect(83, 43, 62, 59);
  ctx.fillRect(246, 34, 74, 68);

  // Windows.
  ctx.fillStyle = "#252a25";
  ctx.fillRect(12, 45, 15, 18);
  ctx.fillRect(48, 45, 15, 18);
  ctx.fillRect(96, 57, 13, 16);
  ctx.fillRect(269, 51, 15, 18);
  ctx.fillRect(295, 51, 15, 18);

  // Square and path leading to the scaffold.
  ctx.fillStyle = "#554a3a";
  ctx.fillRect(0, 103, 320, 77);

  ctx.fillStyle = "#79684a";
  ctx.fillRect(48, 96, 166, 20);

  // Raised public platform and steps.
  ctx.fillStyle = "#654b34";
  ctx.fillRect(222, 76, 75, 7);
  ctx.fillRect(229, 83, 7, 22);
  ctx.fillRect(283, 83, 7, 22);

  ctx.fillRect(207, 96, 15, 5);
  ctx.fillRect(212, 91, 15, 5);
  ctx.fillRect(217, 86, 15, 5);

  // Railing.
  ctx.fillStyle = "#75563a";
  ctx.fillRect(228, 61, 5, 15);
  ctx.fillRect(287, 61, 5, 15);
  ctx.fillRect(228, 61, 64, 4);

  // Townspeople watching.
  ctx.fillStyle = "#181b19";
  ctx.fillRect(18, 84, 12, 25);
  ctx.fillRect(20, 76, 8, 9);

  ctx.fillRect(100, 87, 12, 22);
  ctx.fillRect(102, 79, 8, 9);

  ctx.fillRect(294, 84, 12, 25);
  ctx.fillRect(296, 76, 8, 9);

  // Beadle walking beside Hester.
  ctx.fillStyle = "#242a31";
  ctx.fillRect(beadleX - 4, 87, 9, 17);

  ctx.fillStyle = "#b48a65";
  ctx.fillRect(beadleX - 3, 80, 7, 7);

  ctx.fillStyle = "#302820";
  ctx.fillRect(beadleX - 4, 78, 9, 3);

  ctx.fillRect(beadleX - 3, 104, 3, step ? 5 : 3);
  ctx.fillRect(beadleX + 1, 104, 3, step ? 3 : 5);

  // Hester walks toward the scaffold.
  ctx.save();
  drawHester(
    ctx,
    { x: hesterX, y: 94, moving: walking },
    elapsedMs
  );
  ctx.restore();
}