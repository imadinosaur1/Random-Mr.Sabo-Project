import { drawHester } from "../components/sprite.js";
import { createOpeningScene } from "../scenes/prologue/opening.js";
import { createChapterOneTransition } from "../scenes/transitions/chapter-one.js";
import { createInteractionSystem } from "../components/interaction-system.js";
import { createGuidanceSystem } from "../components/guidance-system.js";
import { createDialogueSystem } from "../components/dialogue-system.js"
import { createPrisonScene } from "../scenes/chapter-one/prison-scene.js"
import { createCollisionsSystem } from "../components/collisions-system.js";
import { createMarketScene } from "../scenes/chapter-one/market-scene.js";
(() => {
  const canvas = document.querySelector("#game");
  const ctx = canvas.getContext("2d");

  const startScreen = document.querySelector("#start-screen");
  const beginButton = document.querySelector("#begin-button");

  ctx.imageSmoothingEnabled = false;

  const VIEW_WIDTH = 320;
  const VIEW_HEIGHT = 180;

  const world = {
    width: 640,
    height: 420
  };

  const player = {
    x: 320,
    y: 218,
    speed: 78,
    facing: "down",
    moving: false
  };

  const camera = {
    x: player.x - VIEW_WIDTH / 2,
    y: player.y - VIEW_HEIGHT / 2
  };

  const keys = new Set();
  const interactionSystem = createInteractionSystem();
  const guidanceSystem = createGuidanceSystem();
  const dialogueSystem = createDialogueSystem(canvas);
  const openingScene = createOpeningScene(canvas);
  const chapterOneTransition = createChapterOneTransition(canvas);
  const collisionsSystem = createCollisionsSystem();

const prisonScene = createPrisonScene({
  player,
  camera,
  interactionSystem,
  guidanceSystem,
  dialogueSystem,
  collisionsSystem,
  onExit: () => {
    prisonScene.exit();
    currentChapterScene = "market";
    marketScene.enter();
  }
});

const marketScene = createMarketScene({
  player,
  camera,
  interactionSystem,
  guidanceSystem,
  collisionSystem: collisionsSystem
});
  
  let gameState = "start";
  let currentChapterScene = "prison";
  let previousTime = performance.now();

  const clamp = (value, min, max) =>
    Math.max(min, Math.min(max, value));

  function pixel(x, y, width, height, color) {
    ctx.fillStyle = color;
    ctx.fillRect(Math.round(x), Math.round(y), width, height);
  }

  // Seeded randomness keeps the landscape consistent each time.
  let seed = 17;

  function random() {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  }

  const grass = Array.from({ length: 230 }, () => ({
    x: random() * world.width,
    y: random() * world.height,
    shade: random()
  }));

  const trees = [];

  for (let x = 24; x < world.width; x += 38) {
    trees.push({
      x,
      y: 24 + random() * 14,
      size: 1 + Math.floor(random() * 2)
    });

    trees.push({
      x: x + 12,
      y: world.height - 34 - random() * 14,
      size: 1 + Math.floor(random() * 2)
    });
  }

  for (let i = 0; i < 40; i++) {
    const rightSide = i % 2 === 0;
    const edge = rightSide ? world.width : 0;

    trees.push({
      x: edge + (rightSide ? -random() * 22 : random() * 22),
      y: 55 + random() * (world.height - 110),
      size: 1 + Math.floor(random() * 2)
    });
  }

  function drawTree(x, y, size) {
    pixel(x - 7 * size + 2, y + 8 * size, 15 * size, 4 * size, "#26372b");
    pixel(x - 2 * size, y + size, 4 * size, 10 * size, "#574633");
    pixel(x - 5 * size, y - 5 * size, 10 * size, 5 * size, "#294332");
    pixel(x - 7 * size, y - 2 * size, 14 * size, 5 * size, "#31503a");
    pixel(x - 9 * size, y + size, 18 * size, 5 * size, "#263d31");
    pixel(x - 3 * size, y - 5 * size, 3 * size, 2 * size, "#3b5c40");
  }

  function drawWorld() {
    pixel(0, 0, world.width, world.height, "#596342");

    for (const spot of grass) {
      const color = spot.shade > 0.5 ? "#68704a" : "#4f5c3f";
      pixel(spot.x, spot.y, 1, 1, color);
    }

    // Worn path through the clearing.
    pixel(266, 0, 107, world.height, "#74684d");
    pixel(273, 0, 91, world.height, "#817456");
    pixel(282, 0, 4, world.height, "#8b7a5a");

    for (let y = 0; y < world.height; y += 18) {
      pixel(280 + (y % 3) * 15, y, 2, 1, "#695e48");
      pixel(333 - (y % 4) * 11, y + 8, 3, 1, "#91815e");
    }

    // Basic world boundary.
    pixel(0, 0, world.width, 7, "#303c31");
    pixel(0, world.height - 7, world.width, 7, "#303c31");
    pixel(0, 0, 7, world.height, "#303c31");
    pixel(world.width - 7, 0, 7, world.height, "#303c31");

    for (const tree of trees) {
      drawTree(tree.x, tree.y, tree.size);
    }

    // Fallen branch and stones.
    pixel(212, 161, 17, 3, "#514332");
    pixel(217, 158, 2, 3, "#71563a");
    pixel(396, 264, 5, 3, "#77735c");
    pixel(404, 267, 3, 2, "#77735c");
  }

  function drawGame(time) {
  ctx.clearRect(0, 0, VIEW_WIDTH, VIEW_HEIGHT);

  ctx.save();
  ctx.translate(-Math.round(camera.x), -Math.round(camera.y));
  const scene =
  currentChapterScene === "prison" ? prisonScene : marketScene;

scene.draw(ctx, time);
guidanceSystem.drawMarker(ctx, time);
  ctx.restore();

  if (dialogueSystem.active) {
    dialogueSystem.draw(ctx);
  } else {
    interactionSystem.drawPrompt(ctx);
    guidanceSystem.drawHUD(ctx);
  }
}

  function updatePlayer(deltaTime) {
    let dx = 0;
    let dy = 0;

    if (keys.has("arrowleft") || keys.has("a")) dx--;
    if (keys.has("arrowright") || keys.has("d")) dx++;
    if (keys.has("arrowup") || keys.has("w")) dy--;
    if (keys.has("arrowdown") || keys.has("s")) dy++;

    player.moving = dx !== 0 || dy !== 0;

    // Keep diagonal movement at the same speed.
    if (dx && dy) {
      dx *= Math.SQRT1_2;
      dy *= Math.SQRT1_2;
    }

    if (dx || dy) {
      player.facing =
        Math.abs(dx) > Math.abs(dy)
          ? (dx < 0 ? "left" : "right")
          : (dy < 0 ? "up" : "down");
    }

    collisionsSystem.move(
  player,
  dx * player.speed * deltaTime,
  dy * player.speed * deltaTime
);

player.x = clamp(player.x, 14, world.width - 14);
player.y = clamp(player.y, 17, world.height - 17);
  }

  beginButton.addEventListener("click", () => {
    gameState = "opening";
    previousTime = performance.now();
    startScreen.classList.add("is-hidden");
  });

 function frame(time) {
  const deltaTime = Math.min((time - previousTime) / 1000, 0.05);
  previousTime = time;

  if (gameState === "opening") {
    openingScene.update();
    openingScene.draw(ctx, time);

    if (openingScene.finished) {
      chapterOneTransition.start();
      gameState = "chapter-one-transition";
    }
  } else if (gameState === "chapter-one-transition") {
    chapterOneTransition.update();
    chapterOneTransition.draw(ctx);

    if (chapterOneTransition.finished) {
  currentChapterScene = "prison";
  prisonScene.enter();
  gameState = "playing";
    }
  } else if (gameState === "playing") {
    dialogueSystem.update();

    if (!dialogueSystem.active) {
      updatePlayer(deltaTime);
      interactionSystem.update(player, keys.has("e"));
     prisonScene.update(deltaTime);
    }

    drawGame(time);

if (dialogueSystem.active) {
  dialogueSystem.draw(ctx);
}
  }

  requestAnimationFrame(frame);
}

  window.addEventListener("keydown", (event) => {
    const key = event.key.toLowerCase();

    if (key.startsWith("arrow") || key === " ") {
      event.preventDefault();
    }

    keys.add(key);
  });

  window.addEventListener("keyup", (event) => {
    keys.delete(event.key.toLowerCase());
  });

  window.addEventListener("blur", () => {
    keys.clear();
  });

  requestAnimationFrame(frame);
})();