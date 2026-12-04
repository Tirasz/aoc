import { Result, Solution } from "../types";

export default class DayOne extends Solution {
  private sortedEntries(input: string) {
    return Object.entries(
      input
        .split("\n")
        .filter((line) => line.length)
        .map((line) => line.trim())
        .reduce(
          (map, id) => {
            map[id] = (map[id] ?? 0) + 1;
            return map;
          },
          {} as Record<number, number>,
        ),
    ).sort((a, b) => a[1] - b[1]);
  }

  firstHalf(input: string): Result {
    return this.sortedEntries(input)
      .slice(-3)
      .map((a) => Number(a[0]))
      .reduce((sum, id) => sum * id, 1);
  }

  secondHalf(input: string): Result {
    return this.sortedEntries(input)
      .slice(0, 3)
      .map((a) => Number(a[0]))
      .reduce((sum, id) => sum * id, 1);
  }
}
