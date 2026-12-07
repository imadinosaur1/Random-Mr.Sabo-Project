import {
  drawHester,
  drawDimmesdale
} from "../../components/sprite.js";

export function createForestScene({
  player,
  camera,
  interactionSystem,
  guidanceSystem,
  collisionsSystem,
  onReturnToTown
}) {
  const world = { width: 960, height: 600 };

  const obstacles = [
    // Brook banks leave a gap for the bridge.
    { x: 0, y: 390, width: 430, height: 25 },
    { x: 530, y: 390, width: 430, height: 25 },

    // Trees around the clearing.
    { x: 130, y: 190, width: 30, height: 100 },
    { x: 790, y: 180, width: 35, height: 110 },
    { x: 170, y: 465, width: 35, height: 80 },
    { x: 755, y: 455, width: 40, height: 90 }
  ];

  const returnTarget = {
    id: "forest-trail",
    x: 480,
    y: 530,
    label: "Return to town",
    onInteract: onReturnToTown
  };

  function enter() {
    player.x = 480;
    player.y = 330;
    player.facing = "down";
    player.moving = false;

    camera.x = player.x - 160;
    camera.y = player.y - 90;

    collisionsSystem.clear();
    collisionsSystem.setObstacles(obstacles);

    interactionSystem.setTargets([returnTarget]);
    guidanceSystem.setTargets([returnTarget]);
    guidanceSystem.setObjective({
      id: "leave-the-forest",
      text: "Follow the trail back to town",
      targetId: "forest-trail"
    });
  }

  function update(deltaTime) {
    const targetX = Math.max(
      0,
      Math.min(player.x - 160, world.width - 320)
    );

    const targetY = Math.max(
      0,
      Math.min(player.y - 90, world.height - 180)
    );

    camera.x += (targetX - camera.x) * Math.min(1, deltaTime * 7);
    camera.y += (targetY - camera.y) * Math.min(1, deltaTime * 7);
  }

  function draw(ctx, time) {
    ctx.fillStyle = "#263a2b";
    ctx.fillRect(0, 0, world.width, world.height);

    // Forest floor and open clearing.
    ctx.fillStyle = "#514633";
    ctx.fillRect(265, 215, 430, 280);

    // Trail leading south toward town.
    ctx.fillStyle = "#806848";
    ctx.fillRect(440, 325, 80, 275);

    // Brook and the small bridge.
    ctx.fillStyle = "#3e6268";
    ctx.fillRect(0, 390, world.width, 25);

    ctx.fillStyle = "#715238";
    ctx.fillRect(430, 384, 100, 38);

    for (let x = 435; x < 530; x += 16) {
      ctx.fillStyle = "#a3875b";
      ctx.fillRect(x, 390, 12, 4);
    }

   function drawTree(x, y, scale, leafColor) {
  const px = (value) => Math.round(value * scale);

  // Ground shadow and roots
  ctx.fillStyle = "#1a291e";
  ctx.fillRect(x + px(8), y + px(112), px(48), px(8));

  ctx.fillStyle = "#392c20";
  ctx.fillRect(x + px(19), y + px(66), px(25), px(54));
  ctx.fillRect(x + px(11), y + px(109), px(13), px(5));
  ctx.fillRect(x + px(39), y + px(109), px(13), px(5));

  // Trunk highlights
  ctx.fillStyle = "#58422c";
  ctx.fillRect(x + px(24), y + px(72), px(5), px(39));

  // Branches
  ctx.fillStyle = "#392c20";
  ctx.fillRect(x + px(13), y + px(51), px(9), px(28));
  ctx.fillRect(x + px(40), y + px(45), px(9), px(34));

  // Blocky canopy
  ctx.fillStyle = "#14251c";
  ctx.fillRect(x + px(5), y + px(27), px(54), px(39));
  ctx.fillRect(x + px(13), y + px(11), px(39), px(57));
  ctx.fillRect(x + px(21), y + px(2), px(24), px(64));

  ctx.fillStyle = leafColor;
  ctx.fillRect(x + px(10), y + px(31), px(43), px(29));
  ctx.fillRect(x + px(17), y + px(17), px(31), px(40));
  ctx.fillRect(x + px(24), y + px(9), px(19), px(43));

  // Leaf highlights
  ctx.fillStyle = "#49603a";
  ctx.fillRect(x + px(18), y + px(21), px(10), px(5));
  ctx.fillRect(x + px(35), y + px(34), px(11), px(5));
  ctx.fillRect(x + px(23), y + px(45), px(8), px(4));
}

const trees = [
  { x: 12,  y: 16,  scale: 1.15, color: "#304832" },
  { x: 115, y: 36,  scale: 1.05, color: "#3a5136" },
  { x: 220, y: 12,  scale: 1.2,  color: "#2b442f" },
  { x: 697, y: 20,  scale: 1.15, color: "#344a32" },
  { x: 810, y: 47,  scale: 1.1,  color: "#415438" },
  { x: 900, y: 10,  scale: 1.2,  color: "#2b442f" },

  { x: 8,   y: 222, scale: 1.1,  color: "#3a5136" },
  { x: 172, y: 213, scale: 0.9,  color: "#304832" },
  { x: 710, y: 218, scale: 0.95, color: "#415438" },
  { x: 865, y: 227, scale: 1.1,  color: "#304832" },

  { x: 18,  y: 440, scale: 1.15, color: "#344a32" },
  { x: 135, y: 458, scale: 1.0,  color: "#415438" },
  { x: 275, y: 490, scale: 0.85, color: "#304832" },
  { x: 650, y: 488, scale: 0.9,  color: "#3a5136" },
  { x: 760, y: 445, scale: 1.1,  color: "#304832" },
  { x: 890, y: 433, scale: 1.15, color: "#3a5136" }
];

trees.forEach((tree) => {
  drawTree(tree.x, tree.y, tree.scale, tree.color);
});

    // Hester and Pearl remain by the brook.
    drawHester(ctx, {
      x: 405,
      y: 355,
      moving: false,
      facing: "right"
    }, time);

    ctx.fillStyle = "#70482f";
    ctx.fillRect(432, 338, 12, 9);
    ctx.fillStyle = "#d5a77e";
    ctx.fillRect(435, 345, 7, 7);
    ctx.fillStyle = "#a52f3b";
    ctx.fillRect(432, 352, 14, 15);

    // The player controls Dimmesdale.
    ctx.save();
    ctx.translate(player.x, player.y);
    ctx.scale(0.85, 0.85);
    ctx.translate(-player.x, -player.y);
    drawDimmesdale(ctx, player, time);
    ctx.restore();
  }

  function exit() {
    collisionsSystem.clear();
  }

  return { enter, update, draw, exit };
}