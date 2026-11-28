import { ask } from "./ask.ts";

const history: string[] = [];
const question = process.argv[2];
const answer = await ask({ question, history });
console.log(answer);
