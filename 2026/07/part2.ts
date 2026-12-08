import { getInput } from '../../lib/index.ts';
import { init } from 'z3-solver';
import type { Arith } from 'z3-solver';

const { Context } = await init();
const { Real, Solver } = Context('main');

let year = 2026;
let day = 7;

let data = await getInput(year, day);

const lines = data.split('\n');

const results: number[] = [];

const getVar = (name: string, vars: Record<string, Arith>) => {
    if(!vars[name]) {
        vars[name] = Real.const(name);
    }
    return vars[name];
}

for(const posIndex of [0, 1]) {
    const solver = new Solver();
    const vars: Record<string, Arith> = {};
    for(const line of lines) {
        const parts = line.split(' ');
        const baseVar = getVar(parts[0], vars);

        if(parts[2] === 'at') {
            const coords = parts[3].split(',');
            solver.add(Real.val(+coords[posIndex]).eq(baseVar));
        }
        else if(parts[2] === 'between') {
            const var1 = getVar(parts[3], vars);
            const var2 = getVar(parts[5], vars);
            solver.add((var1.add(var2)).div(Real.val(2)).eq(baseVar));
        }
        else {
            const coords = parts[2].split(',');
            const otherVar = getVar(parts[4], vars);
            solver.add(Real.val(+coords[posIndex]).add(otherVar).eq(baseVar))
        }
    }

    const result = await solver.check();
    if(result !== 'sat') {
        throw new Error('no solution found');
    }
    results.push(Math.floor(+solver.model().get(getVar('X', vars))));
}

console.log(`${results[0]},${results[1]}`);