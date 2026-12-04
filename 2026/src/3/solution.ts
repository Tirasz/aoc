import { Result, Solution } from "../types";

export default class DayThree extends Solution {
  private toEntry(input: { x: number; y: number }) {
    return `${input.x},${input.y}`;
  }
  private fromEntry(entry: string) {
    return { x: Number(entry.split(",")[0]), y: Number(entry.split(",")[1]) };
  }

  firstHalf(input: string): Result {
    const lines = input.trim().split("\n");
    const positionSet = new Set(
      lines.flatMap((line, x) =>
        [...line].flatMap((c, y) =>
          c === "#" ? [this.toEntry({ x, y })] : [],
        ),
      ),
    );
    const bottomRight = {
      x: lines.length,
      y: lines[0].split("").length,
    };

    let squares = 0;

    positionSet.forEach((entry) => {
      const entryPoint = this.fromEntry(entry);
      const cornerPoint = {
        x: entryPoint.x + 1,
        y: entryPoint.y + 1,
      };
      while (cornerPoint.x <= bottomRight.x && cornerPoint.y <= bottomRight.y) {
        const pointsToCheck = [
          //this.toEntry(entryPoint),
          this.toEntry(cornerPoint),
          this.toEntry({ x: entryPoint.x, y: cornerPoint.y }),
          this.toEntry({ x: cornerPoint.x, y: entryPoint.y }),
        ];
        if (pointsToCheck.every((e) => positionSet.has(e))) {
          squares += 1;
        }
        cornerPoint.x += 1;
        cornerPoint.y += 1;
      }
    });

    return squares;
  }

  secondHalf(input: string): Result {
    const lines = input.trim().split("\n");
    const positionSet = new Set(
      lines.flatMap((line, x) =>
        [...line].flatMap((c, y) =>
          c === "#" ? [this.toEntry({ x, y })] : [],
        ),
      ),
    );

    let squares = 0;

    for (const pointA of positionSet) {
      for (const pointB of positionSet) {
        if (pointA === pointB) {
          continue;
        }
        const A = this.fromEntry(pointA);
        const B = this.fromEntry(pointB);
        const xDiff = A.x - B.x;
        const yDiff = A.y - B.y;
        const pointsToCheck = [
          this.toEntry({ x: A.x - yDiff, y: A.y + xDiff }),
          this.toEntry({ x: B.x - yDiff, y: B.y + xDiff }),
        ];
        if (pointsToCheck.every((e) => positionSet.has(e))) {
          squares += 1;
        }
      }
    }

    return squares / 4;
  }
}
