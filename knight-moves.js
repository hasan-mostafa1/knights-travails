function knightMoves(startPos, endPos) {
  const queue = [];
  const visited = [];
  queue.push([startPos, [startPos]]);
  while (queue.length !== 0) {
    let vertex = queue.shift();
    if (!visited.includes(vertex)) {
      if (vertex[0][0] === endPos[0] && vertex[0][1] === endPos[1]) {
        printResults(vertex[1]);
        break;
      }

      if (vertex[0][0] + 2 < 8) {
        if (vertex[0][1] + 1 < 8) {
          let pos = [vertex[0][0] + 2, vertex[0][1] + 1];
          queue.push([pos, [pos, ...vertex[1]]]);
        }
        if (vertex[0][1] - 1 >= 0) {
          let pos = [vertex[0][0] + 2, vertex[0][1] - 1];
          queue.push([pos, [pos, ...vertex[1]]]);
        }
      }

      if (vertex[0][0] - 2 >= 0) {
        if (vertex[0][1] + 1 < 8) {
          let pos = [vertex[0][0] - 2, vertex[0][1] + 1];
          queue.push([pos, [pos, ...vertex[1]]]);
        }
        if (vertex[0][1] - 1 >= 0) {
          let pos = [vertex[0][0] - 2, vertex[0][1] - 1];
          queue.push([pos, [pos, ...vertex[1]]]);
        }
      }

      if (vertex[0][1] + 2 < 8) {
        if (vertex[0][0] + 1 < 8) {
          let pos = [vertex[0][0] + 1, vertex[0][1] + 2];
          queue.push([pos, [pos, ...vertex[1]]]);
        }
        if (vertex[0][0] - 1 >= 0) {
          let pos = [vertex[0][0] - 1, vertex[0][1] + 2];
          queue.push([pos, [pos, ...vertex[1]]]);
        }
      }

      if (vertex[0][1] - 2 >= 0) {
        if (vertex[0][0] + 1 < 8) {
          let pos = [vertex[0][0] + 1, vertex[0][1] - 2];
          queue.push([pos, [pos, ...vertex[1]]]);
        }
        if (vertex[0][0] - 1 >= 0) {
          let pos = [vertex[0][0] - 1, vertex[0][1] - 2];
          queue.push([pos, [pos, ...vertex[1]]]);
        }
      }

      visited.push(vertex);
    }
  }
}

function printResults(path) {
  console.log(
    ` => You made it in ${path.length - 1} moves!  Here's your path:`
  );
  for (let i = path.length - 1; i >= 0; i--) {
    console.log(path[i]);
  }
}

export { knightMoves };
