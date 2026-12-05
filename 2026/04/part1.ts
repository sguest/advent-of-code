import { getInput } from '../../lib/index.ts';

let year = 2026;
let day = 4;

const generateRuns = (letters: string[], length: number) => {
    let runs = [''];

    for(let i = 0; i < length; i++) {
        let newRuns: string[] = [];

        for(let run of runs) {
            for(let letter of letters) {
                newRuns.push(`${run}${letter}`);
            }
        }

        runs = newRuns;
    }

    return runs;
}

const checkRun = (run: string, code: string) => {
    for(let i = 0; i < code.length; i++) {
        if(code[i] !== '?' && code[i] !== run[i % run.length]) {
            return false;
        }
    }
    return true;
}

let data = await getInput(year, day);

let count = 0;

let lines = data.split('\n');
for(let line of lines) {
    const letters = [...new Set(line.split('').filter(c => c !== '?'))];
    if(!letters.length) {
        count++;
    }
    else
    {
        let found = false;
        let runLength = 1;
        while(!found) {
            let runs = generateRuns(letters, runLength);
            for(let run of runs) {
                if(!found && checkRun(run, line)) {
                    count += runLength;
                    found = true;
                }
            }
            runLength++;
        }
    }
}

console.log(count);