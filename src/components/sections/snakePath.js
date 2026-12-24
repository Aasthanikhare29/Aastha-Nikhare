/** The snake starts this long and grows to at most `maxLength` as it eats. */
export const startLength = 4;
export const maxLength = 30;

const moves = [[1, 0], [0, 1], [0, -1], [-1, 0]];
const offstage = 4;

/**
 * Plans one round for a snake that eats every square in `food` ([column, row] pairs).
 * It comes in from off the left edge, eats the nearest square it can safely reach,
 * and leaves past the right edge. It never crosses its own body.
 *
 * `path[t]` is where the head is at step t, and `lengths[t]` is how long the snake is then.
 */
export function planSnake(food, columns) {
  // The snake may use one square of space around the graph, so rows run from -1 to 7.
  const cellOf = (column, row) => (column + 1) * 9 + row + 1;
  const pointOf = (cell) => [Math.floor(cell / 9) - 1, cell % 9 - 1];
  const exit = cellOf(columns, -1);
  const growth = food.length ? Math.min(1, (maxLength - startLength) / food.length) : 0;

  const left = new Set(food.map(([column, row]) => cellOf(column, row)));
  const path = [];
  const lengths = [];
  const lastVisit = new Map();
  let head = 0;
  const lengthNow = () => startLength + Math.floor((food.length - left.size) * growth);

  function enter(cell) {
    left.delete(cell);
    lastVisit.set(cell, path.length);
    path.push(pointOf(cell));
    lengths.push(lengthNow());
    head = cell;
  }

  /** Walks out from `from` and yields the shortest route to each goal, nearest first. */
  function* routes(from, isGoal, visits, time) {
    const previous = new Map([[from, null]]);
    const length = lengthNow();
    let edge = [from];
    for (let distance = 1; edge.length; distance++) {
      const next = [];
      // Any square visited since this step is still under the body on arrival.
      const tail = time + distance - Math.min(maxLength, length + Math.ceil(distance * growth) + 1);
      for (const cell of edge) {
        const [column, row] = pointOf(cell);
        for (const [dx, dy] of moves) {
          const x = column + dx;
          const y = row + dy;
          const to = cellOf(x, y);
          if (x < -1 || x > columns || y < -1 || y > 7 || previous.has(to) || visits(to) > tail) continue;
          previous.set(to, cell);
          next.push(to);
          if (isGoal(to)) {
            const route = [];
            for (let at = to; at !== from; at = previous.get(at)) route.unshift(at);
            yield route;
          }
        }
      }
      edge = next;
    }
  }

  const visited = (cell) => lastVisit.get(cell) ?? -Infinity;
  const now = () => path.length - 1;

  /** Whether the snake could still get out after taking this route. */
  function canLeaveAfter(route) {
    const end = route.at(-1);
    if (end === exit) return true;
    const visits = (cell) => {
      const i = route.indexOf(cell);
      return i < 0 ? visited(cell) : path.length + i;
    };
    return !routes(end, (cell) => cell === exit, visits, now() + route.length).next().done;
  }

  function nextRoute() {
    for (const route of routes(head, (cell) => left.has(cell), visited, now())) {
      if (canLeaveAfter(route)) return route;
    }
    return null;
  }

  const routeOut = () => routes(head, (cell) => cell === exit, visited, now()).next().value;

  for (let column = -offstage; column < -1; column++) {
    path.push([column, -1]);
    lengths.push(startLength);
  }
  enter(cellOf(-1, -1));

  while (left.size) {
    // With nothing in safe reach, stretch out along the edge and look again.
    const route = nextRoute() ?? (head === exit ? null : routeOut());
    if (!route) break;
    route.forEach(enter);
  }
  if (head !== exit) routeOut()?.forEach(enter);

  // Slide off to the right until the tail has gone too.
  const length = lengthNow();
  for (let i = 1; i <= length + offstage; i++) {
    path.push([columns + i, -1]);
    lengths.push(length);
  }
  return { path, lengths };
}
