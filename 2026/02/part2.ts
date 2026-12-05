import { getInput } from '../../lib/index.ts';

let year = 2026;
let day = 2;

let data = await getInput(year, day);

let counts: Record<string, number> = {};

for(let char of data) {
    counts[char] = (counts[char] || 0) + 1;
}

let distance = 6;
let currentSymbol = 'r';
let points = 'roygbv';
let options = points.split('').filter(o => counts[o]);

while(options.length) {
    options = options.filter(o => o !== currentSymbol);
    distance += (counts[currentSymbol] - 1) * 6;
    let currentIndex = points.indexOf(currentSymbol);
    let newDistance = 0;

    for(let option of options) {
        let nextIndex = points.indexOf(option);
        let nextDistance = (nextIndex + 6 - currentIndex) % 6;
        if(nextDistance > newDistance) {
            newDistance = nextDistance;
            currentSymbol = option;
        }
    }

    distance += newDistance;
}

console.log(distance);