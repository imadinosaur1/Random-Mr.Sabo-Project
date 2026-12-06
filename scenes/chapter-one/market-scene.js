import { drawHester } from "../../components/sprite.js";

export function createMarketScene({
  player,
  camera,
  interactionSystem,
  guidanceSystem,
  collisionsSystem
}) {
  const marketWorld = {
    x: 0,
    y: 0,
    width: 640,
    height: 420
  };

  const cabinTarget = {
    id: "hester-cabin",
    x: 555,
    y: 125
  };

  function enter() {
    player.x = 145;
    player.y = 280;
    player.moving = false;

    camera.x = 0;
    camera.y = Math.max(0, player.y - 90);

    collisionsSystem.clear();
    interactionSystem.setTargets([]);

    guidanceSystem.setTargets([cabinTarget]);
    guidanceSystem.setObjective({
      id: "follow-path-to-cabin",
      text: "Follow the path to Hester's cabin",
      targetId: "hester-cabin"
    });
  }

  function update(deltaTime) {
    const targetX = Math.max(
      marketWorld.x,
      Math.min(
        player.x - 160,
        marketWorld.x + marketWorld.width - 320
      )
    );

    const targetY = Math.max(
      marketWorld.y,
      Math.min(
        player.y - 90,
        marketWorld.y + marketWorld.height - 180
      )
    );

    camera.x += (targetX - camera.x) * Math.min(1, deltaTime * 7);
    camera.y += (targetY - camera.y) * Math.min(1, deltaTime * 7);
  }

  function draw(ctx, time) {
  // Market ground.
  ctx.fillStyle = "#566044";
  ctx.fillRect(0, 0, marketWorld.width, marketWorld.height);

  // Winding dirt path from the market toward the cabin.
  ctx.strokeStyle = "#806848";
  ctx.lineWidth = 38;
  ctx.lineCap = "square";
  ctx.beginPath();
  ctx.moveTo(90, 330);
  ctx.lineTo(225, 280);
  ctx.lineTo(330, 290);
  ctx.lineTo(420, 220);
  ctx.lineTo(555, 145);
  ctx.stroke();

  // Path highlight.
  ctx.strokeStyle = "#9b805a";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(90, 319);
  ctx.lineTo(225, 269);
  ctx.lineTo(330, 279);
  ctx.lineTo(420, 209);
  ctx.lineTo(555, 134);
  ctx.stroke();

  // Market stalls.
  drawStall(ctx, 95, 115, "#8f4938");
  drawStall(ctx, 250, 90, "#6c5840");
  drawStall(ctx, 390, 105, "#7c3f37");

  // Trees.
  drawTree(ctx, 80, 220);
  drawTree(ctx, 300, 170);
  drawTree(ctx, 475, 310);

  // Cabin at the end of the path.
  drawCabin(ctx, cabinTarget.x, cabinTarget.y);

  // Hester, drawn last so the scenery doesn't cover her.
  ctx.save();
  ctx.translate(player.x, player.y);
  ctx.scale(1.25, 1.25);
  ctx.translate(-player.x, -player.y);
  drawHester(ctx, player, time);
  ctx.restore();
}

  function exit() {
    collisionsSystem.clear();
  }

  return {
    enter,
    update,
    draw,
    exit
  };
}