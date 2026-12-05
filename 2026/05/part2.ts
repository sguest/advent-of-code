import { getInput } from '../../lib/index.ts';

let year = 2026;
let day = 5;

const numFn = (num: number) => (input: number) => input * 10 + num;
const multFn = (num: number) => (input: number) => input * num;
const divFn = (num: number) => (input: number) => Math.floor(input / num);
const replaceFn = (a: string, b: string) => (input: number) => +input.toString().split('').map(x => x === a ? b : x).join('');
const octFn = () => (input: number) => +input.toString(8);
const backspaceFn = () => (input: number) => Math.floor(input / 10);

let data = await getInput(year, day);

const fns: ((input: number) => number)[] = [];

const run = (base: number, set: Set<number>) => {
    for(let fn of fns) {
        let result = fn(base);
        if(!set.has(result) && result < 10000)
        {
            set.add(result);
            run(result, set);
        }
    }
}

for(let chars of data.split(' ')) {
    chars = chars.substring(1, chars.length - 1);

    if(chars === 'oct') {
        fns.push(octFn());
    }
    else if(chars === 'bksp') {
        fns.push(backspaceFn());
    }
    else if(chars[0] === '*') {
        fns.push(multFn(+chars.substring(1)));
    }
    else if(chars[0] === '/') {
        fns.push(divFn(+chars.substring(1)));
    }
    else {
        const parts = chars.split('->');
        if(parts.length === 2) {
            fns.push(replaceFn(parts[0], parts[1]));
        }
        else {
            fns.push(numFn(+parts[0]));
        }
    }
}

const set = new Set<number>();
run(0, set);

console.log([...set].reduce((a, b) => a + b, 0));
