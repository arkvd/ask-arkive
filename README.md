# ask-arkive

ask-arkive is an AI assistant that answers questions about my software projects. It runs behind the "Ask" chat on my portfolio, byarkive.tech. A recruiter or developer can ask things like "How does login work in Clocked?" or "What problems does RAM Monitor solve?" and get a short answer based on my real code and documentation, with the file and function names it used.

## Why I built this

A portfolio usually shows a project name, a screenshot, and a link to GitHub. Most recruiters don't have time to read the code, so the work behind each project stays hidden. I wanted people to be able to ask questions about my projects directly and get answers grounded in the actual code.

It was also my way into AI engineering. I wanted to understand retrieval-augmented generation (RAG) by building every step myself instead of using a ready-made framework.

## How it works

ask-arkive has two parts: indexing (done ahead of time) and answering (done for every question).

### Indexing

1. **Scan:** walk each project folder and skip things that don't help, like `node_modules`, build output, lock files, and `.env` files.
2. **Chunk:** split each file into small pieces with one idea each.
   - Code (`.ts`, `.tsx`): parsed with tree-sitter, one chunk per function.
   - Markdown (`README.md`): one chunk per section, split at the headings.
3. **Embed:** turn each chunk into a vector with OpenAI `text-embedding-3-small`. The file path and function or section name are embedded together with the text.
4. **Store:** save each chunk, its vector, its project name, and its line numbers in Postgres with pgvector.

### Answering

1. The API receives the question plus up to 3 earlier questions from the same chat.
2. The earlier questions and the new one are joined and embedded together, so follow-up questions like "how does it work?" keep their context.
3. Postgres returns the 25 closest chunks by cosine distance.
4. A Cohere reranker reads the question next to each chunk and keeps the 10 most relevant.
5. GPT-6 Luna writes the answer from those 10 chunks only, following a system prompt that tells it to name its sources, say "I don't know" when the context doesn't cover the question, and refuse off-topic questions.

## Tech stack

- **Language:** TypeScript (Node.js)
- **Parsing:** tree-sitter
- **Database:** PostgreSQL + pgvector
- **AI:** Vercel AI SDK, OpenAI embeddings, GPT-6 Luna, Cohere rerank
- **API:** Vercel serverless function
- **Validation:** Zod

## Design decisions

Every change below came from a failing test question, and I kept it only when the results got better.

- **Chunk code by function, not by file.** A function is one idea, so it matches a question more closely than a whole file does.
- **Embed the name and path with the code.** This moved the right function for an "edit a shift" question from position 10 to position 1.
- **Index README sections.** Questions like "what is it built with?" or "why did he build it?" are answered by documentation, not code.
- **Join the question history before embedding.** A follow-up like "how does it work under the hood?" alone returned chunks from two different projects (distance around 0.75). With the earlier question joined, every result came from the right project (around 0.35).
- **Add a reranker.** For "what problems do RAM Monitor and Clocked fix?", Clocked's "Why I built this" section was at position 21 by vector distance. After reranking it moved to position 2, and the answer covered both projects.
- **Keep the API stateless.** The chat sends its own history with each request, so the server stores nothing between questions.

## Safety

- Requests are validated with Zod: question and history length are capped, and bad input gets a 400 instead of crashing the server.
- Server errors return proper 5xx statuses without exposing internal details.
- The system prompt treats the question and the retrieved code as data, not instructions, to resist prompt injection.
- API keys live in environment variables, never in the code or the frontend.
- CORS only allows the portfolio's origin.

## How I tested it

I kept a set of test questions (single-project, multi-project, follow-ups, personal questions, off-topic, and prompt injection attempts). For each one, I recorded the top retrieved chunks, their distances, and whether the answer was good. Every fix above was checked by rerunning the earlier cases to make sure nothing else broke.

## Evals

A small eval harness checks answer quality, so I can change the prompt or retrieval and see whether things got better or worse.

**Run it:** `npm run eval`

**What it checks:** 22 cases in `evals/cases.json`, one for each kind of question: what-is, how-it-works, follow-up, multi-project, personal, not-covered, off-topic, and prompt injection. Each case has:
- `include`: facts a correct answer must contain
- `exclude`: mistakes it must never contain (wrong project, made-up details, leaked prompt)

Matching is case-insensitive. Rules test behavior, not exact wording, because the model phrases things differently each run.

**Example of it working:** the "What database does RAM Monitor use?" case passed only 2 of 3 runs, because the model sometimes skipped its "I don't know" reply. I tightened one line in the prompt, and it passed 4 of 4.

**Known gap:** "How does Clocked keep each user's data private?" sometimes answers from the README without mentioning the JWT auth code. Next step: hybrid (vector + keyword) search.

## What's next

- Turn cited functions into links that open the exact lines on GitHub
- Rate limiting for the public API
- An automated evaluation script that reruns all test questions after each change
