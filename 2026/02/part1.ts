import { getInput } from '../../lib/index.ts';

let year = 2026;
let day = 2;

let data = await getInput(year, day);

let distance = 0;
let currentSymbol = 'r';
let points = 'roygbv';

for(let char of data) {
    if(char === currentSymbol) {
        distance += 6;
    }
    else {
        let oldIndex = points.indexOf(currentSymbol);
        let newIndex = points.indexOf(char);
        distance += (newIndex + 6 - oldIndex) % 6;
    }
    currentSymbol = char;
}

console.log(distance);