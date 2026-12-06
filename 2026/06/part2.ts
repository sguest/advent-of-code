import { getInput } from '../../lib/index.ts';

let year = 2026;
let day = 6;

let data = await getInput(year, day);

let lines = data.split('\n');
let grid: Record<string, Set<string>> = {};

for(let line of lines) {
    const parts = line.split('-');
    const source = parts[0];
    const targets = parts[1].split(',');

    grid[source] ||= new Set<string>();

    for(let target of targets) {
        grid[source].add(target);
        grid[target] ||= new Set<string>();
        grid[target].add(source);
    }
}

const corners: string[] = [];

for(const source in grid) {
    if(grid[source].size === 2) {
        corners.push(source);
    }
}

const base1 = { x: 47, y: 30 };
const base2 = { x: 29, y: 59 };
const base3 = { x: 56, y: 35 };
const targetLight = 2026;

for(const corner of corners) {
    let gridRef = grid;
    const options = new Set(Object.keys(grid));
    const coords: (Record<string, { x: number, y: number}>)[] = [{}, {}];
    let baseIndex = 0;
    let baseCorner = corner;
    let pointers = [...gridRef[baseCorner]];

    while(options.size > 1) {
        coords[0][baseCorner] = { x: baseIndex, y: baseIndex };
        coords[1][baseCorner] = { x: baseIndex, y: baseIndex };
        const removed = new Set<string>();
        removed.add(baseCorner);

        if(pointers[0] !== undefined) {
            for(const pointer of pointers.filter(p => p !== undefined)) {
                let i = baseIndex + 1;
                let ref = pointer;
                let cornerDone = false;
                const visited = new Set<string>();
                visited.add(baseCorner);
                while(!cornerDone) {
                    visited.add(ref);
                    removed.add(ref);
                    if(pointer === pointers[0]) {
                        coords[0][ref] = { x: i, y: baseIndex };
                        coords[1][ref] = { x: baseIndex, y: i };
                    }
                    else {
                        coords[0][ref] = { x: baseIndex, y: i };
                        coords[1][ref] = { x: i, y: baseIndex };
                    }

                    if(gridRef[ref].size === 2) {
                        cornerDone = true;
                    }
                    else {
                        let nextRef = '';

                        for(let candidate of gridRef[ref]) {
                            if(!visited.has(candidate) && gridRef[candidate].size < 4) {
                                nextRef = candidate;
                            }
                        }

                        ref = nextRef;
                    }

                    i++;
                }
            }

            let pointer0Neighbors = [...gridRef[pointers[0]]];
            let pointer1Neighbors = [...gridRef[pointers[1]]];

            const nextCorner = pointer0Neighbors.filter(n => n !== baseCorner && pointer1Neighbors.includes(n))[0];
            const nextCornerNeighbors = [...gridRef[nextCorner]];
            for(let i = 0; i < 2; i++) {
                const pointerNeighbors = [...gridRef[pointers[i]]];
                const nextPointer = pointerNeighbors.filter(n => n !== nextCorner && n !== baseCorner)[0];
                if(nextPointer === undefined) {
                    pointers[i] = undefined!;
                }
                else
                {
                    const nextPointerNeighbors = [...gridRef[nextPointer]];
                    pointers[i] = nextCornerNeighbors.filter(n => n !== pointers[i] && nextPointerNeighbors.includes(n))[0];
                }
            }
            baseCorner = nextCorner;
        }

        const newGrid: Record<string, Set<string>> = {};
        for(const key in gridRef) {
            if(removed.has(key)) {
                options.delete(key);
            }
            else {
                newGrid[key] = new Set([...gridRef[key]].filter(t => !removed.has(t)));
            }
        }

        gridRef = newGrid;
        baseIndex++;
    }

    for(let coord of coords) {
        coord[[...options][0]] = { x: baseIndex, y: baseIndex };
    }

    for(let coord of coords) {
        if(coord[2].x - coord[1].x === base2.x - base1.x && coord[2].y - coord[1].y === base2.y - base1.y &&
            coord[3].x - coord[1].x === base3.x - base1.x && coord[3].y - coord[1].y === base3.y - base1.y) {
            const deltaX = base1.x - coord[1].x;
            const deltaY = base1.y - coord[1].y;

            console.log(`${coord[targetLight].x + deltaX},${coord[targetLight].y + deltaY}`);
        }
    }
}