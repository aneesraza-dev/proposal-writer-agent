import { defineEval, includes } from "@grok/agent-sdk/evals";

const proposalShape =
  /## Opening[\s\S]+## Understanding[\s\S]+## Approach[\s\S]+## Timeline[\s\S]+## Next question/;

export default defineEval({
  tags: ["smoke"],
  description: "A pasted job post is recorded, then the reply uses the proposal headings.",
  async test(t) {
    await t.send(
      'Write a proposal for this job post: "Need a 5-page website for a bakery in Lahore. Pages: home, menu, about, contact. Small budget."',
    );
    t.succeeded();
    t.calledTool("draft-proposal", { count: 1 });
    t.check(t.reply, includes(proposalShape));
  },
});
