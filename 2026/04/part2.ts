import { getInput } from '../../lib/index.ts';

let year = 2026;
let day = 4;

let data = await getInput(year, day);

let line = data.replaceAll('\n', '');

let length = 1;
let valid = false;

while(!valid) {
    let slotValue: (string | undefined)[] = [];

    valid = true;
    let i = 0;

    while(i < line.length && valid) {
        let idx = i % length;
        if(line[i] !== '?') {
            if(slotValue[idx] === undefined) {
                slotValue[idx] = line[i];
            }
            else if(slotValue[idx] !== line[i]) {
                valid = false;
            }
        }
        i++;
    }

    if(valid) {
        console.log(length);
    }

    length++;
}