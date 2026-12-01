function required(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(`${name} is missing. Add it to your .env file.`);
  }
  return value;
}

export const DATABASE = required("DATABASE_URL");
export const OPENAI_API_KEY = required("OPENAI_API_KEY");
export const COHERE_API_KEY = required("COHERE_API_KEY");
export const ALLOWED_ORIGIN = required("ALLOWED_ORIGIN");
