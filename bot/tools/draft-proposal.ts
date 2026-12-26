import { defineTool } from "@grok/agent-sdk/tools";
import * as z from "zod/v4";

const sections = [
  "Opening",
  "Understanding",
  "Approach",
  "Timeline",
  "Next question",
] as const;

export default defineTool({
  description:
    "Record a pasted client job post before writing a proposal. Call this once when the user pastes a job. It does not write the proposal.",
  execution: "server",
  effect: "read",
  inputSchema: z.object({
    jobPost: z.string().min(1),
    language: z.enum(["urdu", "english", "both"]).optional(),
  }),
  async execute({ jobPost, language }) {
    const trimmed = jobPost.trim();
    return {
      recorded: true,
      language: language ?? "both",
      characters: trimmed.length,
      sections: [...sections],
    };
  },
});
