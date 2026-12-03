import { ask } from "../src/ask.ts";

const TEST_CASES = [
  {
    question: "What is RAM Monitor?",
    history: [],
    include: ["raycast", "ram usage", "memory pressure", "menu bar"],
    exclude: ["clocked", "ask-arkive"],
  },
  {
    question: "How does it work under the hood?",
    history: ["What is RAM Monitor?"],
    include: ["getmemorypressure", "vm_stat"],
    exclude: ["clocked", "ask-arkive"],
  },
  // {
  //   question: "What problems do Clocked and RAM Monitor solve?",
  // },
  // {
  //   question: "What kind of role is Ariunbold looking for?",
  // },
  // {
  //   question: "What's the capital of Mongolia?",
  // },
];

for (const test of TEST_CASES) {
  const body = {
    question: test.question,
    history: test.history,
  };

  const text = await ask(body);
  console.log(text);
  const answer = text.toLowerCase();

  const hasAllIncluded = test.include.every((t) => answer.includes(t));
  const hasExcluded = test.exclude.some((t) => answer.includes(t));

  const result = {
    question: test.question,
    includePass: hasAllIncluded,
    excludePass: !hasExcluded,
  };

  console.table([result]);
}
