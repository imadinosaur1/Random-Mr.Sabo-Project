import { drawHester } from "../../components/sprite.js";

function drawBrickWall(ctx, x, y, width, height) {
  const colors = ["#55564b", "#4b4d43", "#5b5a4f", "#484a40"];

  for (let row = 0; row < height; row += 14) {
    const offset = Math.floor(row / 14) % 2 ? 20 : 0;

    for (let brickX = -offset; brickX < width; brickX += 42) {
      const left = Math.max(0, brickX + 1);
      const right = Math.min(width, brickX + 39);
      const top = row + 1;
      const brickHeight = Math.min(12, height - top);

      if (right <= left || brickHeight <= 0) continue;

      const colorIndex =
        (Math.floor(brickX / 42) + Math.floor(row / 14) + 20) %
        colors.length;

      ctx.fillStyle = colors[colorIndex];
      ctx.fillRect(x + left, y + top, right - left, brickHeight);

      ctx.fillStyle = "#656355";
      ctx.fillRect(x + left + 2, y + top + 1, Math.max(1, right - left - 6), 1);
    }
  }
}

export function createPrisonScene({
  player,
  camera,
  interactionSystem,
  guidanceSystem,
  dialogueSystem,
  collisionsSystem,
  onExit
}) {
  const ROOM = {
    x: 100,
    y: 60,
    width: 440,
    height: 300,
    wall: 18,
    backWallHeight: 86
  };

  const floor = {
  x: ROOM.x + ROOM.wall,
  y: ROOM.y + ROOM.backWallHeight,
  width: ROOM.width - ROOM.wall * 2,
  height: ROOM.height - ROOM.backWallHeight - ROOM.wall
};

function updateCamera(deltaTime) {
  const targetX = Math.max(
    ROOM.x,
    Math.min(player.x - 160, ROOM.x + ROOM.width - 320)
  );

  const targetY = Math.max(
    ROOM.y,
    Math.min(player.y - 90, ROOM.y + ROOM.height - 180)
  );

  camera.x += (targetX - camera.x) * Math.min(1, deltaTime * 7);
  camera.y += (targetY - camera.y) * Math.min(1, deltaTime * 7);

  console.log("camera:", camera.x, camera.y, "player:", player.x, player.y);
}

function update(deltaTime) {
  updateCamera(deltaTime);
}
  
   const prisonObstacles = [
  {
    id: "back-wall",
    x: ROOM.x,
    y: ROOM.y,
    width: ROOM.width,
    height: ROOM.backWallHeight
  },
  {
    id: "left-wall",
    x: ROOM.x,
    y: floor.y,
    width: ROOM.wall,
    height: floor.height
  },
  {
    id: "right-wall",
    x: ROOM.x + ROOM.width - ROOM.wall,
    y: floor.y,
    width: ROOM.wall,
    height: floor.height
  },
  {
    id: "bottom-wall",
    x: ROOM.x,
    y: ROOM.y + ROOM.height - ROOM.wall,
    width: ROOM.width,
    height: ROOM.wall
  },
  { id: "cot", x: 145, y: 195, width: 70, height: 35 },
  { id: "stool", x: 295, y: 207, width: 24, height: 18 },
  { id: "table", x: 430, y: 245, width: 56, height: 30 },
  { id: "bucket", x: 490, y: 309, width: 18, height: 18 },
  { id: "chillingworth", x: 358, y: 248, width: 14, height: 24 }
];

  const chillingworth = {
  id: "chillingworth",
  type: "person",
  name: "Roger Chillingworth",
  x: 365,
  y: 260,
  radius: 28,
  action: "TALK",
  onInteract: startChillingworthDialogue
};

const medicineBottle = {
  id: "medicine-bottle",
  type: "object",
  name: "medicine bottle",
  x: 458,
  y: 236,
  radius: 24,
  action: "EXAMINE",
  onInteract: examineMedicine
};

  const interactables = [chillingworth,
    
     medicineBottle,

    {
  id: "prison-door",
  x: 160,
  y: 151,
  label: "Leave the prison",
  onInteract: () => {
    onExit();
  }
}];

  function enter() {
    player.x = 260;
    player.y = 165;
    player.moving = false;

  camera.x = Math.max(
  ROOM.x,
  Math.min(player.x - 160, ROOM.x + ROOM.width - 320)
);

camera.y = Math.max(
  ROOM.y,
  Math.min(player.y - 90, ROOM.y + ROOM.height - 180)
);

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
      () => {
        guidanceSystem.completeObjective("inspect-medicine");
        guidanceSystem.setObjective({
          id: "leave-prison",
          text: "Leave the prison",
          targetId: "prison-door"
        });
      }
    );
  }

  function drawChillingworth(ctx, x, y) {
  // Hair and face
  ctx.fillStyle = "#aaa18d";
  ctx.fillRect(x - 7, y - 22, 14, 8);

  ctx.fillStyle = "#d5a77e";
  ctx.fillRect(x - 4, y - 14, 8, 8);

  // Coat and legs
  ctx.fillStyle = "#514239";
  ctx.fillRect(x - 8, y - 6, 16, 16);

  ctx.fillStyle = "#302820";
  ctx.fillRect(x - 6, y + 10, 5, 5);
  ctx.fillRect(x + 2, y + 10, 5, 5);
}

 function draw(ctx, time) {
  // Muted stone surrounds the cell, so there is no black void.
  ctx.fillStyle = "#34332e";
  ctx.fillRect(0, 0, 640, 420);

  // Cell walls.
  ctx.fillStyle = "#414239";
  ctx.fillRect(ROOM.x, ROOM.y, ROOM.width, ROOM.height);

  drawBrickWall(ctx, ROOM.x, ROOM.y, ROOM.width, ROOM.backWallHeight);
  drawBrickWall(
    ctx,
    ROOM.x,
    floor.y,
    ROOM.wall,
    floor.height
  );
  drawBrickWall(
    ctx,
    ROOM.x + ROOM.width - ROOM.wall,
    floor.y,
    ROOM.wall,
    floor.height
  );
  drawBrickWall(
    ctx,
    ROOM.x,
    ROOM.y + ROOM.height - ROOM.wall,
    ROOM.width,
    ROOM.wall
  );

  // Stone floor.
  ctx.fillStyle = "#514b40";
  ctx.fillRect(floor.x, floor.y, floor.width, floor.height);

  // Staggered floor slabs, with gaps instead of graph-like grid lines.
  const floorColors = ["#625a4b", "#5b5548", "#676050", "#595346"];

  for (let row = 0; ; row++) {
    const y = floor.y + 7 + row * 28;
    if (y + 21 > floor.y + floor.height) break;

    const offset = row % 2 ? 23 : 0;

    for (let x = floor.x + 5 - offset; x < floor.x + floor.width - 5; x += 52) {
      const tileX = Math.max(floor.x + 3, x + 2);
      const tileWidth = Math.min(46, floor.x + floor.width - 3 - tileX);
      if (tileWidth <= 0) continue;

      ctx.fillStyle = floorColors[(row + Math.floor(x / 52) + 20) % floorColors.length];
      ctx.fillRect(tileX, y + 2, tileWidth, 20);

      ctx.fillStyle = "#706858";
      ctx.fillRect(tileX + 2, y + 3, Math.max(1, tileWidth - 5), 1);

      ctx.fillStyle = "#484438";
      ctx.fillRect(tileX + 1, y + 20, Math.max(1, tileWidth - 2), 2);
    }
  }

  // Door in the back wall.
  ctx.fillStyle = "#29251f";
  ctx.fillRect(128, 82, 62, 64);

  ctx.fillStyle = "#604a34";
  ctx.fillRect(134, 88, 50, 58);

  ctx.fillStyle = "#29251f";
  ctx.fillRect(141, 94, 36, 52);

  ctx.fillStyle = "#c8a96b";
  ctx.fillRect(171, 115, 3, 3);

  // Barred window.
  ctx.fillStyle = "#222721";
  ctx.fillRect(438, 76, 64, 52);

  ctx.fillStyle = "#77745f";
  ctx.fillRect(443, 81, 54, 42);

  ctx.fillStyle = "#252a25";
  ctx.fillRect(459, 81, 4, 42);
  ctx.fillRect(478, 81, 4, 42);
  ctx.fillRect(443, 100, 54, 4);

  // Window light across part of the floor.
  ctx.fillStyle = "rgba(218, 195, 139, 0.10)";
  ctx.fillRect(442, 128, 54, 7);
  ctx.fillRect(432, 135, 72, 9);
  ctx.fillRect(424, 144, 86, 8);

  // Cot and blanket.
  ctx.fillStyle = "#37332d";
  ctx.fillRect(145, 195, 70, 8);
  ctx.fillRect(151, 203, 5, 23);
  ctx.fillRect(204, 203, 5, 23);

  ctx.fillStyle = "#8b8067";
  ctx.fillRect(149, 190, 62, 8);

  // Small stool.
  ctx.fillStyle = "#493a2c";
  ctx.fillRect(295, 207, 24, 5);
  ctx.fillRect(298, 212, 4, 13);
  ctx.fillRect(312, 212, 4, 13);

  // Table and medicine bottle.
  ctx.fillStyle = "#493a2c";
  ctx.fillRect(430, 245, 56, 6);
  ctx.fillRect(435, 251, 5, 24);
  ctx.fillRect(476, 251, 5, 24);

  ctx.fillStyle = "#9b7547";
  ctx.fillRect(454, 223, 9, 12);

  ctx.fillStyle = "#c8a96b";
  ctx.fillRect(456, 219, 5, 4);

  // Water bucket.
  ctx.fillStyle = "#403d35";
  ctx.fillRect(490, 309, 18, 17);

  ctx.fillStyle = "#77715e";
  ctx.fillRect(492, 307, 14, 3);

  // A few pieces of straw beside the cot.
  ctx.strokeStyle = "#a09169";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(224, 245);
  ctx.lineTo(234, 241);
  ctx.moveTo(238, 254);
  ctx.lineTo(248, 250);
  ctx.moveTo(218, 260);
  ctx.lineTo(228, 257);
  ctx.stroke();

  // Chillingworth and Hester.
  drawChillingworth(ctx, chillingworth.x, chillingworth.y);

  ctx.save();
  ctx.translate(player.x, player.y);
  ctx.scale(1.25, 1.25);
  ctx.translate(-player.x, -player.y);
  drawHester(ctx, player, time);
  ctx.restore();
}

  return {
    enter,
    update,
    exit,
    draw
  };
}