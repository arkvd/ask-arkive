import z from "zod";
import { ask } from "../src/ask.ts";
import type { IBody } from "../src/types.ts";
import { HttpError } from "../src/utils.ts";
import { ALLOWED_ORIGIN } from "../src/config/env.ts";

const RequestSchema = z.object({
  question: z.string().max(300, "Question can be at most 300 characters."),
  history: z
    .array(z.string().max(300, "Question can be at most 300 characters."), {
      error: "History must be an array of strings.",
    })
    .max(3, "History can have at most 3 items."),
});

const CORSHeaders = {
  "Access-Control-Allow-Origin": ALLOWED_ORIGIN,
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
  try {
    const req = await request.json();
    console.log(req);
    const validation = RequestSchema.safeParse(req);
    if (!validation.success)
      throw new HttpError(
        validation.error.issues[0]?.message ?? "Invalid request",
        400,
      );

    const body: IBody = validation.data;
    const result = await ask(body);
    return Response.json({ answer: result }, { headers: CORSHeaders });
  } catch (err) {
    if (err instanceof HttpError) {
      console.error(`[Error Caught]: ${err.message}`);
      return Response.json(
        { error: err.message },
        { status: err.status, headers: CORSHeaders },
      );
    } else if (err instanceof SyntaxError) {
      console.error(`[Error Caught]: ${err.message}`);
      return Response.json(
        { error: "Invalid Entry" },
        { status: 400, headers: CORSHeaders },
      );
    }

    return Response.json(
      { error: "Internal server error" },
      { status: 500, headers: CORSHeaders },
    );
  }
}
