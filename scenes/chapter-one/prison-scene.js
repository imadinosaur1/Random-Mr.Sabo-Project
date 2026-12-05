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
    { id: "chillingworth", x: 342, y: 238, width: 13, height: 22 }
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
  // Dark space around the smaller prison room.
  ctx.fillStyle = "#252a25";
  ctx.fillRect(0, 0, 640, 420);

  // Scale the room artwork around the center of the map.
  ctx.save();
  ctx.translate(320, 210);
  ctx.scale(0.8, 0.8);
  ctx.translate(-320, -210);

  // Prison-room walls and stone floor.
  ctx.fillStyle = "#353830";
  ctx.fillRect(0, 0, 640, 420);

  ctx.fillStyle = "#514b40";
  ctx.fillRect(0, 92, 640, 328);

  // Floor stones.
  ctx.fillStyle = "#625a4b";

  for (let x = 0; x < 640; x += 48) {
    ctx.fillRect(x, 112, 1, 308);
  }

  for (let y = 136; y < 420; y += 40) {
    ctx.fillRect(0, y, 640, 1);
  }

  // Small barred window.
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

  // Draw Chillingworth within the scaled room.
  drawChillingworth(ctx, 355, 258);

  // End the room scaling so Hester isn't shrunk with the room.
  ctx.restore();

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