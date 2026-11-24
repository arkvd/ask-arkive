import { ask } from "../src/ask.ts";

interface IBody {
  question: string;
}

export async function POST(request: Request) {
  const body: IBody = await request.json();
  const result = await ask(body.question);
  return Response.json({ answer: result });
}
