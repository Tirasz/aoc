import { Result, Solution } from "../types";
//                 012345
const INDEX_STR = "roygbv";

export default class DayTwo extends Solution {
  firstHalf(input: string): Result {
    return input
      .trim()
      .split("")
      .map((letter) => INDEX_STR.indexOf(letter))
      .reduce(
        ({ distance, currentIndex }, readIndex) => {
          const dist = ((readIndex - currentIndex + 5) % 6) + 1;
          return { distance: distance + dist, currentIndex: readIndex };
        },
        { distance: 0, currentIndex: 0 },
      ).distance;
  }

  secondHalf(input: string): Result {
    const map = input
      .trim()
      .split("")
      .reduce(
        (map, id) => {
          map[id] = (map[id] ?? 0) + 1;
          return map;
        },
        {} as Record<number, number>,
      );

    const ORDER = "rvbgyo";

    return this.firstHalf(
      ORDER.split("").reduce((resultStr, orderStr) => {
        return resultStr + orderStr.repeat(map[orderStr]);
      }, ""),
    );
  }
}
