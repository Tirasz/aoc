import { Result, Solution } from '../types';

export default class DayOne extends Solution {

  firstHalf(input: string): Result {
    
    return input.split('\n')
      .map(line => ({dir: line[0], n: Number(line.slice(1))}))
      .reduce(({current, solution}, {dir, n}) => {
        const newDialPos = ((dir === "L" ? current - n : current + n) + 100) % 100;
        return {current: newDialPos, solution: solution + (newDialPos === 0 ? 1 : 0)}
      }, {current: 50, solution: 0}).solution;
  }

  secondHalf(input: string): Result {
    return input.split('\n')
      .map(line => ({dir: line[0], n: Number(line.slice(1))}))
      .reduce(({current, solution}, {dir, n}) => {
        const [fullRotations, remainder] = [Math.floor(n / 100), n % 100];
        const newDialPos = ((dir === "L" ? current - remainder : current + remainder) + 100) % 100;
        const remainderClicks = (dir === "L" && current > 0 && remainder >= current) || (dir === "R" && current + remainder >= 100);
        return {current: newDialPos, solution: solution + fullRotations + (remainderClicks ? 1 : 0)}
      }, {current: 50, solution:0}).solution;
  }

}
