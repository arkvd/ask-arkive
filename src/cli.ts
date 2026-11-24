import { ask } from "./ask.ts";

const question = process.argv[2];
const answer = await ask(question);
console.log(answer);
