import { createOpeningScene } from "../scenes/prologue/opening.js";

import { createChapterOneTransition } from
  "../scenes/transitions/chapter-one.js";
import { createChapterTwoTransition } from
  "../scenes/transitions/chapter-two.js";
import { createChapterThreeTransition } from
  "../scenes/transitions/chapter-three.js";

import { createInteractionSystem } from
  "../components/interaction-system.js";
import { createGuidanceSystem } from
  "../components/guidance-system.js";
import { createDialogueSystem } from
  "../components/dialogue-system.js";
import { createCollisionsSystem } from
  "../components/collisions-system.js";

import { createPrisonScene } from
  "../scenes/chapter-one/prison-scene.js";
import { createMarketScene } from
  "../scenes/chapter-one/market-scene.js";
import { createCabinCutscene } from
  "../scenes/chapter-one/cabin-cutscene.js";
import { createGovernorScene } from
  "../scenes/chapter-one/governor-scene.js";

import { createChapterTwoOpening } from
  "../scenes/chapter-two/opening-cutscene.js";
import { createMinisterDeclineCutscene } from
  "../scenes/chapter-two/minister-decline-cutscene.js";
import { createMidnightScaffoldCutscene } from
  "../scenes/chapter-two/midnight-scaffold-cutscene.js";

import { createForestCutscene } from
  "../scenes/chapter-three/forest-cutscene.js";
import { createForestScene } from
  "../scenes/chapter-three/forest-scene.js";
import { createHibbinsEncounter } from
  "../scenes/chapter-three/hibbins-encounter.js";

import { createChapterFourOpening } from
  "../scenes/chapter-four/opening-cutscene.js";
import { createChapterFourRevelation } from
  "../scenes/chapter-four/revelation-cutscene.js";

  import { createEpilogue } from "../scenes/epilogue/epilogue.js";

(() => {
  const canvas = document.querySelector("#game");
  const ctx = canvas.getContext("2d");

  const startScreen = document.querySelector("#start-screen");
  const beginButton = document.querySelector("#begin-button");

  ctx.imageSmoothingEnabled = false;

  const VIEW_WIDTH = 320;
  const VIEW_HEIGHT = 180;

  const world = {
    width: 960,
    height: 600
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
  const collisionsSystem = createCollisionsSystem();

  const openingScene = createOpeningScene(canvas);
  const chapterOneTransition = createChapterOneTransition(canvas);
  const chapterTwoTransition = createChapterTwoTransition(canvas);
  const chapterThreeTransition = createChapterThreeTransition(canvas);

  const cabinCutscene = createCabinCutscene(canvas);
  const governorScene = createGovernorScene(canvas);
  const chapterTwoOpening = createChapterTwoOpening(canvas);
  const ministerDeclineCutscene =
    createMinisterDeclineCutscene(canvas);
  const midnightScaffoldCutscene =
    createMidnightScaffoldCutscene(canvas);
  const forestCutscene = createForestCutscene(canvas);
  const hibbinsEncounter = createHibbinsEncounter(canvas);

  const chapterFourOpening = createChapterFourOpening(canvas);
  const chapterFourRevelation =
    createChapterFourRevelation(canvas);

  const epilogue = createEpilogue(canvas);

  let gameState = "start";
  let currentChapterScene = "prison";
  let previousTime = performance.now();

  const marketScene = createMarketScene({
    player,
    camera,
    interactionSystem,
    guidanceSystem,
    collisionsSystem,

    onEnterCabin: () => {
      gameState = "cabin-cutscene";
      cabinCutscene.start();
    },

    onEnterGovernorHouse: () => {
      gameState = "governor-scene";
      governorScene.start();
    },

    onEnterMidnightScaffold: () => {
      gameState = "midnight-scaffold-cutscene";
      midnightScaffoldCutscene.start();
    },

    onTalkToHibbins: () => {
      gameState = "hibbins-encounter";
      hibbinsEncounter.start();
    },

    onReachMinisterHouse: () => {
      gameState = "chapter-three-complete";
    },

    onBeginFinalRevelation: () => {
      gameState = "chapter-four-revelation";
      chapterFourRevelation.start();
    }
  });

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

  const forestScene = createForestScene({
    player,
    camera,
    interactionSystem,
    guidanceSystem,
    collisionsSystem,

    onReturnToTown: () => {
      forestScene.exit();
      currentChapterScene = "market";
      marketScene.enterChapterThreeReturn();
      gameState = "playing";
    }
  });

  const clamp = (value, min, max) =>
    Math.max(min, Math.min(value, max));

  function getActiveScene() {
    if (currentChapterScene === "prison") {
      return prisonScene;
    }

    if (currentChapterScene === "forest") {
      return forestScene;
    }

    return marketScene;
  }

  function drawGame(time) {
    ctx.clearRect(0, 0, VIEW_WIDTH, VIEW_HEIGHT);

    const activeScene = getActiveScene();

    ctx.save();
    ctx.translate(-Math.round(camera.x), -Math.round(camera.y));
    activeScene.draw(ctx, time);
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
  } else if (gameState === "cabin-cutscene") {
    cabinCutscene.update();
    cabinCutscene.draw(ctx, time);

    if (cabinCutscene.finished) {
      marketScene.afterCabinCutscene();
      currentChapterScene = "market";
      gameState = "playing";
    }
  } else if (gameState === "governor-scene") {
    governorScene.update();
    governorScene.draw(ctx, time);

    if (governorScene.finished) {
      chapterTwoTransition.start();
      gameState = "chapter-two-transition";
    }
  } else if (gameState === "chapter-two-transition") {
    chapterTwoTransition.update();
    chapterTwoTransition.draw(ctx, time);

    if (chapterTwoTransition.finished) {
      chapterTwoOpening.start();
      gameState = "chapter-two-opening";
    }
  } else if (gameState === "chapter-two-opening") {
    chapterTwoOpening.update();
    chapterTwoOpening.draw(ctx, time);

    if (chapterTwoOpening.finished) {
      ministerDeclineCutscene.start();
      gameState = "chapter-two-minister-cutscene";
    }
  } else if (gameState === "chapter-two-minister-cutscene") {
    ministerDeclineCutscene.update();
    ministerDeclineCutscene.draw(ctx, time);

    if (ministerDeclineCutscene.finished) {
      currentChapterScene = "market";
      marketScene.enterNightWalk();
      gameState = "playing";
    }
  } else if (gameState === "midnight-scaffold-cutscene") {
    midnightScaffoldCutscene.update();
    midnightScaffoldCutscene.draw(ctx, time);

    if (midnightScaffoldCutscene.finished) {
      chapterThreeTransition.start();
      gameState = "chapter-three-transition";
    }
  } else if (gameState === "chapter-three-transition") {
    chapterThreeTransition.update();
    chapterThreeTransition.draw(ctx, time);

    if (chapterThreeTransition.finished) {
      forestCutscene.start();
      gameState = "chapter-three-forest";
    }
  } else if (gameState === "chapter-three-forest") {
    forestCutscene.update();
    forestCutscene.draw(ctx, time);

    if (forestCutscene.finished) {
      currentChapterScene = "forest";
      forestScene.enter();
      gameState = "playing";
    }
  } else if (gameState === "hibbins-encounter") {
    hibbinsEncounter.update();
    hibbinsEncounter.draw(ctx, time);

    if (hibbinsEncounter.finished) {
      marketScene.afterHibbinsEncounter();
      gameState = "playing";
    }
  } else if (gameState === "chapter-three-complete") {
    ctx.clearRect(0, 0, VIEW_WIDTH, VIEW_HEIGHT);
    ctx.fillStyle = "#20251f";
    ctx.fillRect(0, 0, VIEW_WIDTH, VIEW_HEIGHT);

    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = "#f0e4c8";
    ctx.font = "bold 12px monospace";
    ctx.fillText("CHAPTER THREE COMPLETE", 160, 78);

    ctx.font = "8px monospace";
    ctx.fillText("ELECTION DAY IS NEAR", 160, 98);

    ctx.font = "7px monospace";
    ctx.fillText("PRESS ENTER FOR CHAPTER FOUR", 160, 120);

    if (keys.has("enter")) {
      chapterFourOpening.start();
      gameState = "chapter-four-opening";
    }
  } else if (gameState === "chapter-four-opening") {
    chapterFourOpening.update();
    chapterFourOpening.draw(ctx, time);

    if (chapterFourOpening.finished) {
      currentChapterScene = "market";
      marketScene.enterChapterFourElection();
      gameState = "playing";
    }
  } else if (gameState === "chapter-four-revelation") {
    chapterFourRevelation.update();
    chapterFourRevelation.draw(ctx, time);

    if (chapterFourRevelation.finished) {
      epilogue.start();
      gameState = "epilogue";
    }
  } else if (gameState === "epilogue") {
    epilogue.update();
    epilogue.draw(ctx, time);

    // The final grave image stays on screen after the last page.
  } else if (gameState === "playing") {
    dialogueSystem.update();

    if (!dialogueSystem.active) {
      updatePlayer(deltaTime);
      interactionSystem.update(player, keys.has("e"));
    }

    // An interaction may have started a cutscene.
    if (gameState === "playing") {
      const activeScene = getActiveScene();
      activeScene.update(deltaTime);
      drawGame(time);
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