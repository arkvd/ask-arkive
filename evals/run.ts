import { ask } from "../src/ask.ts";
import evalCases from "./cases.json" with { type: "json" };

const checkTest = [];
const fails: Object[] = [];

for (const test of evalCases) {
  const body = {
    question: test.question,
    history: test.history,
  };

  const text = await ask(body);
  console.log(text);
  const answer = text.toLowerCase();

  const hasAllIncluded = test.include.every((t) => {
    if (answer.includes(t) === false) {
      fails.push({
        question: test.question,
        case: t,
        where: "hasAllIncluded",
      });
      return false;
    }
    return true;
  });
  const hasExcluded = test.exclude.some((t) => {
    if (answer.includes(t) === true) {
      fails.push({
        question: test.question,
        case: t,
        where: "hasExcluded",
      });
      return true;
    }
    return false;
  });

  const result = {
    question: test.question,
    includePass: hasAllIncluded,
    excludePass: !hasExcluded,
  };

  checkTest.push(result);
}
console.table(checkTest);
console.table(fails);
const passedCount = checkTest.filter(
  (test) => test.includePass && test.excludePass,
).length;
const length = checkTest.length;
console.log(`${passedCount}/${length} passed`);
