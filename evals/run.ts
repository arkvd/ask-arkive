import { ask } from "../src/ask.ts";

const TEST_CASES = [
  {
    question: "What is RAM Monitor?",
    history: [],
    include: ["Raycast", "RAM Usage", "memory pressure", "menu bar"],
    exclude: ["clocked", "ask-arkive"],
  },
  {
    question: "How does it work under the hood?",
    history: ["What is RAM Monitor?"],
    include: ["getMemoryPressure", "vm_stat"],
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

  const hasAll = test.include.every((t) => text.includes(t));
  if (hasAll) {
    console.table({
      question: test.question,
      pass: true,
    });
  } else {
    console.table({
      question: test.question,
      pass: false,
    });
  }
}
