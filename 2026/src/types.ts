export type Result = string | number;

export abstract class Solution {
  run(input: string) {
    console.log("First half: ");
    console.time("First half took");
    const first = this.firstHalf(input);
    console.timeEnd("First half took");
    console.log(first);

    console.log("---------------------------");

    console.log("Second half: ");
    console.time("Second half took");
    const second = this.secondHalf(input);
    console.timeEnd("Second half took");
    console.log(second);
  }

  abstract firstHalf(input: string): Result;
  abstract secondHalf(input: string): Result;
}
