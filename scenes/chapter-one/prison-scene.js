import { drawHester } from "../../components/sprite.js";

export function createPrisonScene({
  player,
  camera,
  interactionSystem,
  guidanceSystem,
  dialogueSystem,
  collisionsSystem
}) {
    const prisonObstacles = [
    { id: "door", x: 88, y: 96, width: 56, height: 87 },
    { id: "cot", x: 160, y: 188, width: 74, height: 43 },
    { id: "table", x: 298, y: 255, width: 54, height: 30 },
    { id: "chillingworth", x: 342, y: 238, width: 13, height: 22 },
    { id: "top-wall", x: 64, y: 42, width: 512, height: 74 },
    { id: "left-wall", x: 64, y: 116, width: 18, height: 246 },
    { id: "right-wall", x: 558, y: 116, width: 18, height: 246 },
    { id: "bottom-wall", x: 64, y: 362, width: 512, height: 16 }
  ];

  const chillingworth = {
    id: "chillingworth",
    type: "person",
    name: "Roger Chillingworth",
    x: 355,
    y: 258,
    radius: 28,
    action: "TALK",
    onInteract: startChillingworthDialogue
  };

  const medicineBottle = {
    id: "medicine-bottle",
    type: "object",
    name: "medicine bottle",
    x: 320,
    y: 250,
    radius: 22,
    action: "EXAMINE",
    onInteract: examineMedicine
  };

  const interactables = [chillingworth, medicineBottle];

  function enter() {
    player.x = 230;
    player.y = 258;
    player.moving = false;

    camera.x = player.x - 160;
    camera.y = player.y - 90;

    interactionSystem.setTargets(interactables);
    guidanceSystem.setTargets(interactables);
    guidanceSystem.setObjective({
      id: "talk-to-chillingworth",
      text: "Talk to Chillingworth",
      targetId: "chillingworth"
    });

    collisionsSystem.setObstacles(prisonObstacles);
  }

  function exit() {
  collisionsSystem.clear();
}


  function startChillingworthDialogue() {
    dialogueSystem.start(
      [
        {
          speaker: "CHILLINGWORTH",
          text: "I have come to tend to you as a physician."
        },
        {
          speaker: "HESTER",
          text: "You are my husband."
        },
        {
          speaker: "CHILLINGWORTH",
          text: "Keep my identity secret, and I will keep yours."
        },
        {
          speaker: "CHILLINGWORTH",
          text: "Tell me: who is Pearl's father?"
        },
        {
          speaker: "HESTER",
          text: "I will not reveal his name."
        }
      ],
      () => {
        guidanceSystem.completeObjective("talk-to-chillingworth");
        guidanceSystem.setObjective({
          id: "inspect-medicine",
          text: "Examine the medicine bottle",
          targetId: "medicine-bottle"
        });
      }
    );
  }

  function examineMedicine() {
    dialogueSystem.start(
      [
        {
          speaker: "HEST​ER",
          text: "Chillingworth studies his medicines in silence."
        }
      ],
      () => guidanceSystem.completeObjective("inspect-medicine")
    );
  }

 function draw(ctx, time) {
  // Dark stone outside the room, instead of a black void.
  ctx.fillStyle = "#292b26";
  ctx.fillRect(0, 0, 640, 420);

  ctx.save();
  ctx.translate(320, 210);
  ctx.scale(0.8, 0.8);
  ctx.translate(-320, -210);

  // Solid stone walls.
  ctx.fillStyle = "#414239";
  ctx.fillRect(0, 0, 640, 420);

  // Staggered blocks on the back wall.
  const wallColors = ["#55564b", "#4b4d43", "#5b5a4f", "#484a40"];

  for (let row = 0; row < 6; row++) {
    const y = row * 16;
    const offset = row % 2 === 0 ? 0 : 22;

    for (let x = -offset; x < 640; x += 44) {
      const colorIndex = (row + Math.floor((x + offset) / 44)) % wallColors.length;
      ctx.fillStyle = wallColors[colorIndex];
      ctx.fillRect(x + 1, y + 1, 40, 14);

      ctx.fillStyle = "#626054";
      ctx.fillRect(x + 3, y + 2, 34, 1);
    }
  }

  // Side and back wall borders.
  ctx.fillStyle = "#393b34";
  ctx.fillRect(0, 92, 22, 308);
  ctx.fillRect(618, 92, 22, 308);
  ctx.fillRect(0, 400, 640, 20);

  // Floor base.
  ctx.fillStyle = "#514b40";
  ctx.fillRect(22, 92, 596, 308);

  // Individual stone slabs, staggered so the floor doesn't look like graph paper.
  const floorColors = ["#625a4b", "#5b5548", "#676050", "#595346"];

  for (let row = 0; row < 10; row++) {
    const y = 100 + row * 29;
    const offset = row % 2 === 0 ? 0 : 25;

    for (let x = 25 - offset; x < 615; x += 54) {
      const colorIndex = (row + Math.floor((x + offset) / 54)) % floorColors.length;

      ctx.fillStyle = floorColors[colorIndex];
      ctx.fillRect(x + 2, y + 2, 47, 22);

      ctx.fillStyle = "#706858";
      ctx.fillRect(x + 4, y + 3, 43, 1);

      ctx.fillStyle = "#484438";
      ctx.fillRect(x + 3, y + 22, 45, 2);
    }
      // Damp, mossy patches along the base of the wall.
  ctx.fillStyle = "#3b4435";
  ctx.fillRect(42, 82, 28, 5);
  ctx.fillRect(51, 78, 13, 4);
  ctx.fillRect(575, 84, 24, 5);
  ctx.fillRect(584, 80, 11, 4);

  // A few cracks in the old stonework.
  ctx.strokeStyle = "#292c27";
  ctx.lineWidth = 2;

  ctx.beginPath();
  ctx.moveTo(246, 25);
  ctx.lineTo(241, 34);
  ctx.lineTo(247, 40);
  ctx.lineTo(238, 51);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(403, 61);
  ctx.lineTo(410, 68);
  ctx.lineTo(405, 77);
  ctx.stroke();

  // Soft light falling from the barred window.
  ctx.fillStyle = "rgba(218, 195, 139, 0.10)";
  ctx.fillRect(468, 84, 82, 8);
  ctx.fillRect(454, 92, 105, 10);
  ctx.fillRect(441, 102, 128, 12);

  // A few pieces of straw beside the cot.
  ctx.strokeStyle = "#a09169";
  ctx.lineWidth = 2;

  ctx.beginPath();
  ctx.moveTo(219, 250);
  ctx.lineTo(229, 246);
  ctx.moveTo(235, 258);
  ctx.lineTo(245, 254);
  ctx.moveTo(213, 264);
  ctx.lineTo(223, 261);
  ctx.stroke();

  // Scuffs on the floor near the doorway.
  ctx.strokeStyle = "#403c34";
  ctx.beginPath();
  ctx.moveTo(112, 204);
  ctx.lineTo(128, 207);
  ctx.moveTo(119, 212);
  ctx.lineTo(135, 210);
  ctx.stroke();
  }

  // Barred window.
  ctx.fillStyle = "#222721";
  ctx.fillRect(475, 30, 76, 55);

  ctx.fillStyle = "#77745f";
  ctx.fillRect(480, 35, 66, 45);

  ctx.fillStyle = "#252a25";
  ctx.fillRect(495, 35, 4, 45);
  ctx.fillRect(522, 35, 4, 45);
  ctx.fillRect(480, 55, 66, 4);

  // Heavy prison door.
  ctx.fillStyle = "#29251f";
  ctx.fillRect(30, 68, 70, 108);

  ctx.fillStyle = "#604a34";
  ctx.fillRect(37, 75, 56, 101);

  ctx.fillStyle = "#29251f";
  ctx.fillRect(45, 83, 40, 93);

  // Cot.
  ctx.fillStyle = "#37332d";
  ctx.fillRect(120, 190, 92, 12);
  ctx.fillRect(128, 202, 5, 34);
  ctx.fillRect(199, 202, 5, 34);

  ctx.fillStyle = "#8b8067";
  ctx.fillRect(125, 183, 82, 10);

  // Table and medicine bottle.
  ctx.fillStyle = "#493a2c";
  ctx.fillRect(292, 266, 68, 7);
  ctx.fillRect(299, 273, 5, 30);
  ctx.fillRect(348, 273, 5, 30);

  ctx.fillStyle = "#9b7547";
  ctx.fillRect(316, 239, 9, 12);

  ctx.fillStyle = "#c8a96b";
  ctx.fillRect(318, 235, 5, 4);

  // Chillingworth is drawn with the room scale.
  drawChillingworth(ctx, 355, 258);

  ctx.restore();

  // Draw Hester after restoring the room scale.
  // Use this scale here only if sprite.js doesn't already scale her.
  ctx.save();
  ctx.translate(player.x, player.y);
  ctx.scale(1.25, 1.25);
  ctx.translate(-player.x, -player.y);
  drawHester(ctx, player, time);
  ctx.restore();
}

  function drawChillingworth(ctx, x, y) {
    // Gray hair and face.
    ctx.fillStyle = "#aaa18d";
    ctx.fillRect(x - 7, y - 22, 14, 8);

    ctx.fillStyle = "#d5a77e";
    ctx.fillRect(x - 4, y - 17, 8, 8);

    // Physician's dark clothing.
    ctx.fillStyle = "#514239";
    ctx.fillRect(x - 8, y - 9, 16, 17);

    ctx.fillStyle = "#302820";
    ctx.fillRect(x - 6, y + 8, 5, 5);
    ctx.fillRect(x + 2, y + 8, 5, 5);
  }

  return {
    enter,
    exit,
    draw
  };
}