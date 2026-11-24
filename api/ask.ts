import { ask } from "../src/ask.ts";

interface IBody {
  question: string;
}

const CORSHeaders = {
  "Access-Control-Allow-Origin": "http://localhost:5173",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization",
};

export async function OPTIONS() {
  return new Response(null, {
    status: 200,
    headers: CORSHeaders,
  });
}

export async function POST(request: Request) {
  const body: IBody = await request.json();
  const result = await ask(body.question);
  return Response.json({ answer: result }, { headers: CORSHeaders });
}
