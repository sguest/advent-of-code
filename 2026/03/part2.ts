import { getInput } from '../../lib/index.ts';

let year = 2026;
let day = 3;

let data = await getInput(year, day);

let grid: boolean[][] = [];


let lines = data.split('\n');
for(let y = 0; y < lines.length; y++) {
    const line = lines[y];
    for(let x = 0; x < line.length; x++) {
        grid[x] ||= [];
        grid[x][y] = (line[x] === '#');
    }
}

let gridSize = grid.length;
let count = 0;

for(let x = 0; x < gridSize; x++) {
    for(let y = 0; y < gridSize; y++) {
        if(grid[x][y]) {
            for(let dx = 1; dx < gridSize - x; dx++) {
                for(let dy = 0; dy <= x; dy++) {
                    if(grid[x + dx][y + dy] && grid[x + dx - dy][y + dx + dy] && grid[x - dy][y + dx]) {
                        count++;
                    }
                }
            }
        }
    }
}

console.log(count);