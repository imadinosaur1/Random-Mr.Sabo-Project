import {
  drawHester,
  drawDimmesdale
} from "../../components/sprite.js";

export function createMarketScene({
  player,
  camera,
  interactionSystem,
  guidanceSystem,
  collisionsSystem,
  onEnterCabin = () => {},
  onEnterGovernorHouse = () => {},
  onEnterMidnightScaffold = () => {},
  onTalkToHibbins = () => {},
  onReachMinisterHouse = () => {},
  onBeginFinalRevelation = () => {}
}) {
  const marketWorld = {
    x: 0,
    y: 0,
    width: 960,
    height: 600
  };

  const marketObstacles = [
    // Meetinghouse
    { x: 42, y: 75, width: 112, height: 94 },

    // Buildings around the square
    { x: 170, y: 28, width: 94, height: 74 },
    { x: 278, y: 22, width: 98, height: 80 },
    { x: 390, y: 30, width: 102, height: 72 },
    { x: 500, y: 48, width: 104, height: 78 },
    { x: 22, y: 287, width: 105, height: 86 },
    { x: 143, y: 330, width: 104, height: 68 },
    { x: 386, y: 342, width: 108, height: 66 },
    { x: 510, y: 284, width: 104, height: 88 },

    // Scaffold and steps
    { x: 159, y: 181, width: 80, height: 55 },
    { x: 145, y: 236, width: 34, height: 10 },

    // Market stalls
    { x: 282, y: 145, width: 54, height: 44 },
    { x: 347, y: 152, width: 54, height: 44 },
    { x: 412, y: 137, width: 54, height: 44 },

    // Prison
    { x: 18, y: 180, width: 88, height: 68 },

    // Governor's house and garden
    { x: 660, y: 110, width: 145, height: 104 },
    { x: 645, y: 235, width: 65, height: 4 },
    { x: 750, y: 235, width: 70, height: 4 },
    { x: 645, y: 235, width: 4, height: 36 },
    { x: 816, y: 235, width: 4, height: 36 },
    { x: 645, y: 267, width: 175, height: 4 },
    { x: 790, y: 225, width: 6, height: 22 },

    // Water beyond the shoreline
    {
      x: 0,
      y: 515,
      width: marketWorld.width,
      height: marketWorld.height - 515
    },

    // Hester's cabin
    { x: 820, y: 415, width: 62, height: 47 }
  ];

  const ministerHouseObstacle = {
    x: 820,
    y: 285,
    width: 80,
    height: 64
  };

  const chapterThreeObstacles = [
    ...marketObstacles,
    ministerHouseObstacle
  ];

  let nightWalkMode = false;
  let chapterThreeMode = false;
  let chapterFourMode = false;

  const cabinTarget = {
    id: "hester-cabin",
    x: 850,
    y: 470,
    label: "Enter Hester's cabin",
    onInteract: onEnterCabin
  };

  const governorHouseTarget = {
    id: "governor-house",
    x: 732,
    y: 225,
    label: "Enter Governor Bellingham's house",
    onInteract: onEnterGovernorHouse
  };

  const nightScaffoldTarget = {
    id: "night-scaffold",
    x: 200,
    y: 255,
    label: "Examine the scaffold",
    onInteract: () => {
      player.moving = false;
      onEnterMidnightScaffold();
    }
  };

  const hibbinsTarget = {
    id: "mistress-hibbins",
    x: 520,
    y: 255,
    label: "Speak with Mistress Hibbins",
    onInteract: onTalkToHibbins
  };

  const ministerHouseTarget = {
    id: "dimmesdale-house",
    x: 860,
    y: 360,
    label: "Enter the minister's house",
    onInteract: onReachMinisterHouse
  };

  const finalScaffoldTarget = {
    id: "election-scaffold",
    x: 200,
    y: 255,
    label: "Approach the scaffold",
    onInteract: onBeginFinalRevelation
  };

  function afterCabinCutscene() {
    interactionSystem.setTargets([governorHouseTarget]);
    guidanceSystem.setTargets([governorHouseTarget]);
    guidanceSystem.setObjective({
      id: "visit-governor",
      text: "Go to Governor Bellingham's house",
      targetId: "governor-house"
    });
  }

  function afterGovernorScene() {
    interactionSystem.setTargets([]);
    guidanceSystem.setTargets([]);
    guidanceSystem.setObjective({
      id: "return-to-market",
      text: "Chapter One complete",
      targetId: "market-square"
    });
  }

  function enter() {
    nightWalkMode = false;
    chapterThreeMode = false;
    chapterFourMode = false;

    player.x = 260;
    player.y = 210;
    player.facing = "down";
    player.moving = false;

    camera.x = Math.max(
      marketWorld.x,
      Math.min(player.x - 160, marketWorld.width - 320)
    );
    camera.y = Math.max(
      marketWorld.y,
      Math.min(player.y - 90, marketWorld.height - 180)
    );

    collisionsSystem.clear();
    collisionsSystem.setObstacles(marketObstacles);

    interactionSystem.setTargets([cabinTarget]);
    guidanceSystem.setTargets([cabinTarget]);
    guidanceSystem.setObjective({
      id: "follow-path-to-cabin",
      text: "Follow the path to Hester's cabin",
      targetId: "hester-cabin"
    });
  }

  function enterNightWalk() {
    nightWalkMode = true;
    chapterThreeMode = false;
    chapterFourMode = false;

    player.x = 430;
    player.y = 300;
    player.facing = "left";
    player.moving = false;

    camera.x = Math.max(
      marketWorld.x,
      Math.min(player.x - 160, marketWorld.width - 320)
    );
    camera.y = Math.max(
      marketWorld.y,
      Math.min(player.y - 90, marketWorld.height - 180)
    );

    collisionsSystem.clear();
    collisionsSystem.setObstacles(marketObstacles);

    interactionSystem.setTargets([nightScaffoldTarget]);
    guidanceSystem.setTargets([nightScaffoldTarget]);
    guidanceSystem.setObjective({
      id: "walk-to-scaffold-at-night",
      text: "Walk to the scaffold",
      targetId: "night-scaffold"
    });
  }

  function enterChapterThreeReturn() {
    nightWalkMode = false;
    chapterThreeMode = true;
    chapterFourMode = false;

    player.x = 730;
    player.y = 365;
    player.facing = "left";
    player.moving = false;

    camera.x = Math.max(
      marketWorld.x,
      Math.min(player.x - 160, marketWorld.width - 320)
    );
    camera.y = Math.max(
      marketWorld.y,
      Math.min(player.y - 90, marketWorld.height - 180)
    );

    collisionsSystem.clear();
    collisionsSystem.setObstacles(chapterThreeObstacles);

    interactionSystem.setTargets([hibbinsTarget]);
    guidanceSystem.setTargets([hibbinsTarget]);
    guidanceSystem.setObjective({
      id: "speak-with-hibbins",
      text: "Speak with Mistress Hibbins",
      targetId: "mistress-hibbins"
    });
  }

  function afterHibbinsEncounter() {
    interactionSystem.setTargets([ministerHouseTarget]);
    guidanceSystem.setTargets([ministerHouseTarget]);
    guidanceSystem.setObjective({
      id: "go-home",
      text: "Go to Dimmesdale's house",
      targetId: "dimmesdale-house"
    });
  }

  function enterChapterFourElection() {
    nightWalkMode = false;
    chapterThreeMode = false;
    chapterFourMode = true;

    // Hester enters town along the road from the shore.
    player.x = 730;
    player.y = 400;
    player.facing = "left";
    player.moving = false;

    camera.x = Math.max(
      marketWorld.x,
      Math.min(player.x - 160, marketWorld.width - 320)
    );
    camera.y = Math.max(
      marketWorld.y,
      Math.min(player.y - 90, marketWorld.height - 180)
    );

    collisionsSystem.clear();
    collisionsSystem.setObstacles(marketObstacles);

    interactionSystem.setTargets([finalScaffoldTarget]);
    guidanceSystem.setTargets([finalScaffoldTarget]);
    guidanceSystem.setObjective({
      id: "election-day-scaffold",
      text: "Make your way to the scaffold",
      targetId: "election-scaffold"
    });
  }

  function update(deltaTime) {
    const targetX = Math.max(
      marketWorld.x,
      Math.min(player.x - 160, marketWorld.width - 320)
    );

    const targetY = Math.max(
      marketWorld.y,
      Math.min(player.y - 90, marketWorld.height - 180)
    );

    camera.x += (targetX - camera.x) * Math.min(1, deltaTime * 7);
    camera.y += (targetY - camera.y) * Math.min(1, deltaTime * 7);
  }

  function draw(ctx, time) {
    function drawBuilding(x, y, width, height, wallColor, roofColor) {
      ctx.fillStyle = "#302820";
      ctx.fillRect(x - 4, y - 5, width + 8, 22);

      ctx.fillStyle = roofColor;
      ctx.fillRect(x, y, width, 15);
      ctx.fillRect(x + 5, y - 4, width - 10, 5);

      ctx.fillStyle = wallColor;
      ctx.fillRect(x + 4, y + 15, width - 8, height - 15);

      ctx.fillStyle = "#48392c";
      ctx.fillRect(x + 9, y + 18, 3, height - 22);
      ctx.fillRect(x + width - 13, y + 18, 3, height - 22);

      ctx.fillStyle = "#352820";
      ctx.fillRect(x + width / 2 - 7, y + height - 25, 14, 25);

      ctx.fillStyle = "#c0a16d";
      ctx.fillRect(x + 13, y + 25, 13, 12);
      ctx.fillRect(x + width - 26, y + 25, 13, 12);
    }

    function drawVillager(x, y, coatColor) {
      ctx.fillStyle = "#c99a70";
      ctx.fillRect(x - 3, y - 10, 6, 6);

      ctx.fillStyle = "#352820";
      ctx.fillRect(x - 4, y - 12, 8, 3);

      ctx.fillStyle = coatColor;
      ctx.fillRect(x - 5, y - 4, 10, 11);

      ctx.fillStyle = "#302820";
      ctx.fillRect(x - 4, y + 7, 3, 4);
      ctx.fillRect(x + 1, y + 7, 3, 4);
    }

    function drawHibbins(x, y) {
      ctx.fillStyle = "#191d20";
      ctx.fillRect(x - 8, y - 21, 16, 12);
      ctx.fillRect(x - 10, y - 9, 20, 23);

      ctx.fillStyle = "#c99a70";
      ctx.fillRect(x - 4, y - 14, 8, 8);

      ctx.fillStyle = "#302820";
      ctx.fillRect(x - 2, y - 11, 2, 2);
      ctx.fillRect(x + 2, y - 11, 2, 2);
    }

    // Grass and market square
    ctx.fillStyle = "#566044";
    ctx.fillRect(0, 0, marketWorld.width, marketWorld.height);

    ctx.fillStyle = "#77705d";
    ctx.fillRect(125, 105, 420, 245);

    // Shoreline and water
    ctx.fillStyle = "#b69c68";
    ctx.fillRect(0, 505, marketWorld.width, 10);

    ctx.fillStyle = "#4d6970";
    ctx.fillRect(
      0,
      515,
      marketWorld.width,
      marketWorld.height - 515
    );

    // Prison and rosebush
    drawBuilding(18, 180, 88, 68, "#51483b", "#302d28");

    ctx.fillStyle = "#29251f";
    ctx.fillRect(53, 220, 18, 28);

    ctx.fillStyle = "#315039";
    ctx.fillRect(28, 257, 22, 7);
    ctx.fillRect(31, 251, 16, 7);
    ctx.fillRect(36, 247, 9, 5);

    ctx.fillStyle = "#a84c4b";
    ctx.fillRect(32, 250, 3, 3);
    ctx.fillRect(41, 254, 3, 3);

    // Short lane from prison to the market
    ctx.strokeStyle = "#806848";
    ctx.lineWidth = 18;
    ctx.beginPath();
    ctx.moveTo(105, 220);
    ctx.lineTo(145, 220);
    ctx.stroke();

    // Governor's mansion and garden
    drawBuilding(660, 110, 145, 104, "#b7aa8d", "#514235");

    ctx.fillStyle = "#d0c5a4";
    ctx.fillRect(666, 129, 133, 13);

    ctx.fillStyle = "#e0d9bc";
    ctx.fillRect(674, 133, 3, 3);
    ctx.fillRect(692, 136, 3, 3);
    ctx.fillRect(745, 131, 3, 3);
    ctx.fillRect(777, 137, 3, 3);

    ctx.strokeStyle = "#806848";
    ctx.lineWidth = 20;
    ctx.lineCap = "butt";
    ctx.lineJoin = "round";
    ctx.beginPath();
    ctx.moveTo(640, 280);
    ctx.lineTo(690, 260);
    ctx.lineTo(732, 225);
    ctx.stroke();

    ctx.fillStyle = "#493a2c";
    ctx.fillRect(645, 235, 65, 4);
    ctx.fillRect(750, 235, 70, 4);
    ctx.fillRect(645, 235, 4, 36);
    ctx.fillRect(816, 235, 4, 36);
    ctx.fillRect(645, 267, 175, 4);

    // Fruit tree
    ctx.fillStyle = "#574633";
    ctx.fillRect(790, 225, 6, 22);

    ctx.fillStyle = "#3b5938";
    ctx.fillRect(780, 213, 26, 18);

    ctx.fillStyle = "#9b6545";
    ctx.fillRect(785, 218, 4, 4);
    ctx.fillRect(798, 224, 4, 4);

    // Square stones
    const stoneColors = ["#827a65", "#746d5c", "#8b8068", "#706a59"];

    for (let row = 0; row < 8; row++) {
      for (let col = 0; col < 12; col++) {
        const x = 133 + col * 34 + (row % 2) * 12;
        const y = 112 + row * 29;

        ctx.fillStyle = stoneColors[(row + col) % stoneColors.length];
        ctx.fillRect(x, y, 30, 24);
      }
    }

    // Road across the square toward the cabin
    ctx.strokeStyle = "#806848";
    ctx.lineWidth = 34;
    ctx.lineCap = "square";
    ctx.beginPath();
    ctx.moveTo(195, 315);
    ctx.lineTo(225, 260);
    ctx.lineTo(345, 260);
    ctx.lineTo(430, 205);
    ctx.lineTo(540, 220);
    ctx.lineTo(640, 280);
    ctx.lineTo(730, 350);
    ctx.lineTo(cabinTarget.x, cabinTarget.y + 20);
    ctx.stroke();

    // Meetinghouse and tower
    drawBuilding(42, 75, 112, 94, "#66543f", "#40352d");

    ctx.fillStyle = "#40352d";
    ctx.fillRect(80, 42, 38, 36);
    ctx.fillRect(87, 28, 24, 16);
    ctx.fillRect(94, 16, 10, 14);

    // Scaffold and pillory
    ctx.fillStyle = "#443326";
    ctx.fillRect(159, 210, 80, 8);
    ctx.fillRect(167, 218, 5, 18);
    ctx.fillRect(226, 218, 5, 18);
    ctx.fillRect(151, 236, 28, 5);
    ctx.fillRect(145, 241, 34, 5);

    ctx.fillStyle = "#5a412c";
    ctx.fillRect(177, 181, 5, 29);
    ctx.fillRect(216, 181, 5, 29);
    ctx.fillRect(177, 181, 44, 5);

    ctx.fillStyle = "#29251f";
    ctx.fillRect(188, 190, 20, 4);
    ctx.fillRect(196, 185, 4, 14);

    // Buildings around the square
    drawBuilding(170, 28, 94, 74, "#755b43", "#49372c");
    drawBuilding(278, 22, 98, 80, "#806447", "#46372d");
    drawBuilding(390, 30, 102, 72, "#705940", "#49372c");
    drawBuilding(500, 48, 104, 78, "#806447", "#49372c");

    drawBuilding(22, 287, 105, 86, "#755b43", "#49372c");
    drawBuilding(143, 330, 104, 68, "#806447", "#46372d");
    drawBuilding(386, 342, 108, 66, "#705940", "#49372c");
    drawBuilding(510, 284, 104, 88, "#806447", "#49372c");

    // Market stalls
    const stalls = [
      { x: 285, y: 145, color: "#8f4938" },
      { x: 350, y: 152, color: "#6c5840" },
      { x: 415, y: 137, color: "#7c3f37" }
    ];

    for (const stall of stalls) {
      ctx.fillStyle = "#493a2c";
      ctx.fillRect(stall.x, stall.y + 19, 48, 25);

      ctx.fillStyle = stall.color;
      ctx.fillRect(stall.x - 3, stall.y, 54, 17);

      ctx.fillStyle = "#d2b57c";
      ctx.fillRect(stall.x + 9, stall.y, 7, 17);
      ctx.fillRect(stall.x + 31, stall.y, 7, 17);

      ctx.fillStyle = "#c1a06c";
      ctx.fillRect(stall.x - 3, stall.y + 17, 54, 4);
    }

    // Hester's cabin
    drawBuilding(
      cabinTarget.x - 30,
      cabinTarget.y - 55,
      62,
      47,
      "#796047",
      "#45352b"
    );

    // Chapter Three: path, minister's house, and Mistress Hibbins
    if (chapterThreeMode) {
      ctx.strokeStyle = "#806848";
      ctx.lineWidth = 24;
      ctx.lineCap = "square";
      ctx.beginPath();
      ctx.moveTo(640, 280);
      ctx.lineTo(730, 350);
      ctx.lineTo(860, 350);
      ctx.stroke();

      drawBuilding(820, 285, 80, 64, "#715844", "#332b26");
      drawHibbins(520, 255);
    }

    // Chapter Four: Election Day banners
    if (chapterFourMode) {
      ctx.strokeStyle = "#d0bd8b";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(258, 116);
      ctx.lineTo(535, 116);
      ctx.stroke();

      const bannerColors = ["#8e2630", "#d0bd8b", "#40513b"];

      for (let x = 265, index = 0; x < 535; x += 24, index++) {
        ctx.fillStyle = bannerColors[index % bannerColors.length];
        ctx.beginPath();
        ctx.moveTo(x, 117);
        ctx.lineTo(x + 17, 117);
        ctx.lineTo(x + 8, 130);
        ctx.fill();
      }
    }

    // Townspeople are absent during the nighttime walk.
    if (!nightWalkMode) {
      drawVillager(145, 208, "#514239");
      drawVillager(132, 226, "#393c39");
      drawVillager(250, 199, "#57433c");
      drawVillager(258, 221, "#3f493b");
      drawVillager(325, 230, "#52463a");
      drawVillager(375, 207, "#45443c");
      drawVillager(465, 246, "#5a4139");
      drawVillager(490, 225, "#45483c");
    }

    // Night overlay for Chapter Two
    if (nightWalkMode) {
      ctx.fillStyle = "rgba(8, 13, 29, 0.68)";
      ctx.fillRect(0, 0, marketWorld.width, marketWorld.height);

      ctx.fillStyle = "#b69b62";
      [
        [185, 56], [240, 56],
        [294, 50], [350, 50],
        [407, 59], [462, 59],
        [522, 77], [580, 77],
        [38, 320], [105, 320],
        [160, 363], [220, 363],
        [405, 375], [470, 375],
        [526, 318], [592, 318],
        [682, 140], [776, 140]
      ].forEach(([x, y]) => {
        ctx.fillRect(x, y, 7, 8);
      });
    }

    // Draw Dimmesdale in Chapters Two and Three; Hester otherwise.
    const characterScale = chapterThreeMode
      ? 0.85
      : nightWalkMode
        ? 0.75
        : 1.25;

    ctx.save();
    ctx.translate(player.x, player.y);
    ctx.scale(characterScale, characterScale);
    ctx.translate(-player.x, -player.y);

    if (chapterThreeMode || nightWalkMode) {
      drawDimmesdale(ctx, player, time);
    } else {
      drawHester(ctx, player, time);
    }

    ctx.restore();
  }

  function exit() {
    collisionsSystem.clear();
    nightWalkMode = false;
    chapterThreeMode = false;
    chapterFourMode = false;
  }

  return {
    enter,
    enterNightWalk,
    enterChapterThreeReturn,
    enterChapterFourElection,
    update,
    draw,
    exit,
    afterCabinCutscene,
    afterGovernorScene,
    afterHibbinsEncounter
  };
}