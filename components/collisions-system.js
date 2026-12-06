export function createCollisionsSystem({
  playerWidth = 10,
  playerHeight = 8,
  playerOffsetY = 5
} = {}) {
  let obstacles = [];

  function setObstacles(nextObstacles) {
    obstacles = nextObstacles;
  }

  function clear() {
    obstacles = [];
  }

  function overlapsAt(player, x, y, obstacle) {
    const left = x - playerWidth / 2;
    const top = y + playerOffsetY - playerHeight / 2;
    const right = left + playerWidth;
    const bottom = top + playerHeight;

    return (
      left < obstacle.x + obstacle.width &&
      right > obstacle.x &&
      top < obstacle.y + obstacle.height &&
      bottom > obstacle.y
    );
  }

  function blockedAt(player, x, y) {
    return obstacles.some((obstacle) =>
      overlapsAt(player, x, y, obstacle)
    );
  }

  function move(player, deltaX, deltaY) {
    // Resolve axes separately so Hester can slide along obstacles.
    const oldX = player.x;
    player.x += deltaX;

    if (blockedAt(player, player.x, player.y)) {
      player.x = oldX;
    }

    const oldY = player.y;
    player.y += deltaY;

    if (blockedAt(player, player.x, player.y)) {
      player.y = oldY;
    }
  }

  return {
    setObstacles,
    clear,
    move
  };
}