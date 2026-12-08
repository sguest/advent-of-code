import { getInput } from '../../lib/index.ts';

let year = 2026;
let day = 7;

let data = await getInput(year, day);

let lines = data.split('\n');
const instructions: Record<string, string[]> = {};

for(const line of lines) {
    const parts = line.split(' ');
    instructions[parts[0]] = parts.slice(2);
}

const coords: Record<string, { x: number, y: number }> = {};

const findPoint = (point: string) => {
    if(coords[point]) {
        return;
    }

    const inst = instructions[point];

    if(inst[0] === 'at') {
        const parts = inst[1].split(',');
        coords[point] = { x: +parts[0], y: +parts[1] };
        return;
    }

    if(inst[0] === 'between') {
        findPoint(inst[1]);
        findPoint(inst[3]);
        const point1 = coords[inst[1]];
        const point2 = coords[inst[3]];
        coords[point] = { x: (point1.x + point2.x) / 2, y: (point1.y + point2.y) / 2 };
        return;
    }

    findPoint(inst[2]);
    const pointFrom = coords[inst[2]];
    const parts = inst[0].split(',');
    coords[point] = { x: +parts[0] + pointFrom.x, y: +parts[1] + pointFrom.y };
}


findPoint('SHOVEL');
console.log(`${coords.SHOVEL.x},${coords.SHOVEL.y}`);