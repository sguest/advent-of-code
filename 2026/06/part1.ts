import { getInput } from '../../lib/index.ts';

let year = 2026;
let day = 6;

let data = await getInput(year, day);

let lines = data.split('\n');
let grid: Record<string, Set<string>> = {};
const options = new Set<string>();

for(let line of lines) {
    const parts = line.split('-');
    const source = parts[0];
    const targets = parts[1].split(',');

    grid[source] ||= new Set<string>();

    options.add(source);

    for(let target of targets) {
        grid[source].add(target);
        grid[target] ||= new Set<string>();
        grid[target].add(source);
    }
}

while(options.size > 1) {
    const newGrid: Record<string, Set<string>> = {};
    const removed = new Set<string>();

    for(const source in grid) {
        const targets = grid[source];
        if(targets.size < 4) {
            removed.add(source);
            options.delete(source);
        }
        else {
            newGrid[source] = targets;
        }
    }

    for(const remove of removed) {
        for(const target of grid[remove]) {
            if(newGrid[target])
            {
                newGrid[target].delete(remove);
            }
        }
    }

    grid = newGrid;
}

console.log([...options][0])