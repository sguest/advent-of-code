import { getInput } from '../../lib/index.ts';

let year = 2026;
let day = 1;

let data = await getInput(year, day);

let lines = data.split('\n');
const lookup: Record<number, number> = {};

for(let line of lines) {
    let val = +line;
    lookup[val] = (lookup[val] || 0) + 1;
}

const sorted = Object.entries(lookup).sort((a, b) => a[1] - b[1]);

console.log(+sorted[0][0] * +sorted[1][0] * +sorted[2][0]);