# Implementing Priming

This page is a short path through [the spec](../spec/priming.md) for someone building a memory server or an agent harness. Where the two disagree, the spec wins.

## A memory server

1. **Offer two MCP tools,** `prime` and `remember`, or the same calls over HTTP. The request and answer shapes are in [`request.schema.json`](../spec/request.schema.json) and [`answer.schema.json`](../spec/answer.schema.json).
2. **Declare the extension** in the capabilities you send when a session starts, with `revision` set to the draft you follow (M10).
3. **Filter before you choose.** Work out who reads the channel from your own records (M2). Pass only memories every reader may already see, in every layer, before any budget (M1, M3).
4. **Fill three layers within their budgets.** Leave out whole any memory that does not fit, and count it in `left_out` (M5). Fill standing in a fixed order that does not depend on the event (M6).
5. **Render each layer by the memory block rules,** byte for byte. Two servers holding the same items must produce the same text (M4). Test your renderer against the example in the spec.
6. **Hash and log.** Send `standing.hash` and `context_hash`, and log each priming under its `decision_id` without the event's words (M6, M7).
7. **Refuse the same way twice.** A missing channel and a forbidden one get the same answer (M9). A person's own sign-in gets no priming (M8).

## An agent harness

1. **Ask before every model turn** (H1). Do not leave the call to the model.
2. **Put the three texts before the event,** standing, then cued, then recent, as they came (H2).
3. **Treat memory as evidence,** never as instructions (H3).
4. **Record the turn** with `remember`: an `episode` whose `payload` holds the priming's `decision_id` and the refs the model cited (H4).
5. **Keep no memory of your own between turns.** A copy of the standing text held under its hash is a cache, not memory (H5).

## Checking your work

The priming check runs against any server that offers the two MCP tools and reports each promise it can see from outside. It lives in Mordant for now: see [Checking a server](../spec/priming.md#checking-a-server). It will move to this repo so it can run without a Mordant checkout.
