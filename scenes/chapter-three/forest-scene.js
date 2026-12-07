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

    // Trees around the clearing.
    ctx.fillStyle = "#17251c";
    [
      [90, 220, 45, 180],
      [180, 100, 35, 190],
      [720, 120, 45, 180],
      [840, 220, 55, 190],
      [145, 475, 55, 125],
      [785, 470, 60, 130]
    ].forEach(([x, y, width, height]) => {
      ctx.fillRect(x, y, width, height);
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