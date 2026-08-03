// Brainwaves — blog posts. Each post renders at /brainwaves/<slug>.
// "self-healing-locators" is a real write-up of github.com/utham9/self-healing.
// TODO: the remaining three are sample essays wired end-to-end so the section is
// fully functional. Replace their body copy with Utham's final published essays.

// A paragraph's `links` turn substrings of its own `text` into anchors. Each
// `text` must appear verbatim in the paragraph; anything unmatched is ignored.
export type InlineLink = { text: string; href: string };

export type PostBlock =
  | { type: "p"; text: string; links?: InlineLink[] }
  | { type: "h"; text: string }
  | { type: "code"; file: string; code: string };

export type Post = {
  slug: string;
  date: string; // YYYY-MM-DD
  title: string;
  tag: string;
  read: string; // e.g. "5 min"
  excerpt: string;
  body: PostBlock[];
};

export const blogPosts: Post[] = [
  {
    slug: "self-healing-locators",
    date: "2026-08-02",
    title: "Self-Healing Locators Without Letting the LLM Write One",
    tag: "Architecture",
    read: "8 min",
    excerpt:
      "A heal service where the model never sees your page source and never writes a selector — and why that constraint is what makes it trustworthy.",
    body: [
      {
        type: "p",
        text: "Every broken selector in a test suite is the same bug wearing a different hat: something in the markup moved, and a string written months ago no longer points at it. The obvious 2026 fix is to hand the page and the failure to a model and ask for a new selector. I built the opposite of that, and the constraint turned out to be the whole point.",
      },
      {
        type: "p",
        text: "The service exposes one endpoint. POST a page source and whatever you know about the element — the locator that broke, a prose description, or both — and it returns exactly one locator, already proven to resolve to exactly one node in the page source you sent. It covers Selenium, Playwright and Appium across web, Android, iOS and React Native, including shadow DOM.",
      },
      { type: "h", text: "The model gets one closed question" },
      {
        type: "p",
        text: "The pipeline is deterministic on both ends and the model sits in a single step in the middle.",
      },
      {
        type: "code",
        file: "pipeline.py",
        code: `parse → shortlist candidates → disambiguate → generate ladder → validate → answer
                              ↑
                        LLM sits only here`,
      },
      {
        type: "p",
        text: "Deterministic code prunes thousands of nodes down to roughly eight candidates, then asks the model one question: which index is the target? A 5 MB page produces a ~3 KB prompt. The model never receives the page source, and it cannot emit an invalid selector because it never writes one — it returns an integer.",
      },
      {
        type: "p",
        text: "That single decision cascades into everything else. The privacy problem disappears: page source can carry customer data, and with the model seeing only candidate summaries there is far less to leak — set LLM_ENABLED=false and nothing leaves your network at all. The hallucination problem disappears too, because the output space is a list index, not a selector grammar. And the model is skipped entirely whenever the deterministic ranking is already clear, which is most of the time. The deterministic path answers in 0–2 ms and scores 12 of 13 on the mutation harness on its own.",
      },
      { type: "h", text: "Nothing is returned unvalidated" },
      {
        type: "p",
        text: "Every candidate is evaluated against the page source in that same request and must clear three bars: it compiles, it matches exactly one node, and it matches the node. Match count alone is not enough — a perfectly unique selector can point confidently at the wrong element. If nothing clears all three, the caller gets a 422 explaining why instead of a guess.",
      },
      {
        type: "p",
        text: "This is also why the cache can't poison anything. It sits in front of the disambiguation step and nowhere else; generation and validation run on every request, hit or miss. A cached answer is re-proven against the page in hand and dropped if it no longer resolves.",
      },
      { type: "h", text: "Ladders, and what they refuse to climb" },
      {
        type: "p",
        text: "Each platform has an ordered ladder of strategies. Web goes data-testid → role → stable id → aria-label → exact text → relative to a stable ancestor → semantic classes → short anchored XPath. Android starts at resource-id, iOS at accessibility id, React Native at testID. XPath is a last resort everywhere and never absolute.",
      },
      {
        type: "p",
        text: "More interesting is what gets rejected outright, because these all look stable in a single snapshot: generated ids (:r3:, ember1043, a bare UUID), build-hashed classes (css-1x2y3z), absolute paths, index chains, and data-dependent text like a price or a timestamp. Returning one of those is worse than returning nothing — it converts a loud failure now into a silent one next sprint.",
      },
      {
        type: "p",
        text: "React Native gets the strictest treatment. It renders real native views, so the hierarchy is generic ViewGroup and XCUIElementTypeOther, deeply nested, reshaping between renders and RN versions. When a component has no testID, no accessibilityLabel and no text, the service returns a 422 naming the element and telling you to add a testID. There is deliberately no structural fallback, because a ViewGroup[3]/ViewGroup[1] path would break on the next render.",
      },
      { type: "h", text: "Shadow DOM is a capture problem first" },
      {
        type: "p",
        text: "Most shadow DOM locator advice skips the actual failure. driver.page_source and page.content() return the light DOM only — shadow roots are simply absent, so the element you are hunting is not in the payload at all. No amount of clever selection recovers it. You have to serialize with declarative shadow DOM before you send anything.",
      },
      {
        type: "code",
        file: "capture.js",
        code: `document.documentElement.getHTML({
  serializableShadowRoots: true,
  shadowRoots: [...allOpenRoots],
})`,
      },
      {
        type: "p",
        text: "After that the answer depends on who is running it. Playwright's engine pierces open roots, so it gets plain CSS — validated for uniqueness across every scope, not just the target's own. Selenium and WebdriverIO get a >>> chain, one segment per boundary, each unique inside its own root. XPath is never emitted behind a boundary: it cannot cross one, and a caller who ran it would silently get zero matches. Closed roots are untraversable by any tool, so they return 422 rather than a guess.",
      },
      { type: "h", text: "Evidence that argues with itself" },
      {
        type: "p",
        text: "A broken locator and a description are better together than either alone, and not for the obvious reason. If a positional locator still resolves after a refactor, it may now point at a different element — a wrapper div was inserted, rows were reordered. So credit for a surviving locator is scaled by that locator's own robustness: a surviving data-testid is strong evidence, a surviving //div[1]//button is nearly none.",
      },
      {
        type: "p",
        text: "The sharper rule is that a surviving locator whose element answers none of the description earns no credit at all. An id that outlived the element it was written for is the ordinary way a locator ends up gripping the wrong thing, and averaging the scores lets it through — a zero description match dilutes rather than argues. So contradiction counts against, and no intact verdict is issued when the evidence disagrees with itself.",
      },
      {
        type: "p",
        text: "There is a known gap, and it stays in the repo as a failing test. When an id is not merely renamed but swapped onto a sibling, the stolen id corroborates itself: scoring reads the description against every attribute, so the wrong element matches the words through the very id that moved onto it. The stale evidence and the confirming evidence are the same string. It counts against the published heal rate rather than being deleted to protect the number.",
      },
      { type: "h", text: "The timeout that wasn't" },
      {
        type: "p",
        text: "The most useful thing I measured had nothing to do with locators. Testing against a hosted NVIDIA NIM endpoint, one index decision took 132 seconds on deepseek-v4-pro and blew past 300 seconds on glm-5.2. Slow providers are not news. What is news: a litellm.completion(timeout=120) against that endpoint took 363 seconds to raise. The SDK's own timeout did not bind.",
      },
      {
        type: "p",
        text: "So the budget is enforced here instead, on a daemon worker thread that gets abandoned when the deadline passes. The same request went from 363.2 s to 150.0 s under it, still returning the correct deterministic locator, because on timeout the pipeline simply keeps the answer it already had and sets llm_used: false. Two regression tests cover it. If you are wiring an LLM into anything latency-sensitive, do not assume your client library's timeout parameter is a real deadline — measure the raise, not the docs.",
      },
      { type: "h", text: "Why this shape generalises" },
      {
        type: "p",
        text: "The pattern here isn't specific to locators. Put the model where judgement is genuinely needed, give it the smallest possible decision, and let deterministic code own everything that can be proven. The model contributes a tie-break on an ambiguous minority; validation contributes the guarantee. A dead endpoint then costs you accuracy on a handful of hard cases instead of taking the service down — which is the difference between a demo and something you let near a release pipeline.",
      },
      {
        type: "p",
        text: "The code is on GitHub at github.com/utham9/self-healing — FastAPI, provider-agnostic through LiteLLM, and the mutation harness that keeps the heal rate honest.",
        links: [
          {
            text: "github.com/utham9/self-healing",
            href: "https://github.com/utham9/self-healing",
          },
        ],
      },
    ],
  },
  {
    slug: "agentifying-the-sdlc",
    date: "2026-03-14",
    title: "Agentifying the SDLC",
    tag: "Agentic AI",
    read: "6 min",
    excerpt:
      "Moving quality from writing tests to orchestrating agents that write, run and heal them.",
    body: [
      {
        type: "p",
        text: "For two decades the unit of quality engineering was the test script — something a human wrote, maintained, and eventually deleted when it became too brittle to trust. That model doesn't scale to the release cadence modern platforms demand. The bottleneck was never execution; it was authorship. So we moved the authorship into agents.",
      },
      { type: "h", text: "From scripts to state machines" },
      {
        type: "p",
        text: "Instead of a linear script, each test flow is modelled as a stateful graph. Nodes generate candidate steps, execute them against the app, and decide whether to advance, retry, or heal. LangGraph gives us durable state between those nodes, so an agent can reason about what it just observed rather than replaying a fixed sequence.",
      },
      {
        type: "code",
        file: "agent_loop.py",
        code: `graph = StateGraph(TestState)
graph.add_node("generate", rag_generate)
graph.add_node("validate", execute_and_heal)
graph.add_edge("generate", "validate")
agent = graph.compile()`,
      },
      { type: "h", text: "The generate → validate → heal loop" },
      {
        type: "p",
        text: "The generate node drafts a step from grounded context — a PRD, a design doc, a code schema. The validate node runs it and inspects the result. When a selector drifts or a screen changes, the heal node proposes a fix and feeds it back into state rather than failing the run. Flakiness stops being a human triage problem and becomes a step the graph handles on its own.",
      },
      { type: "h", text: "What changed in practice" },
      {
        type: "p",
        text: "Across a 25+ engineer organisation this cut regression cycle time by roughly 40% and build-verification time by 75%. But the more durable win is cultural: engineers spend their time defining what \"correct\" means and reviewing agent behaviour, not hand-patching XPaths at 2am.",
      },
      {
        type: "p",
        text: "Agentifying the SDLC isn't about removing engineers from the loop. It's about moving them up a level — from authoring steps to orchestrating the systems that author them.",
      },
    ],
  },
  {
    slug: "rag-for-qa-prds-to-test-scripts",
    date: "2026-02-02",
    title: "RAG for QA: PRDs → Test Scripts",
    tag: "RAG",
    read: "5 min",
    excerpt:
      "Grounding test generation in the same documents humans read — PRDs, API schemas and design docs.",
    body: [
      {
        type: "p",
        text: "An LLM asked to \"write tests for the payments screen\" will happily invent plausible-looking steps that have nothing to do with your actual product. The fix is the same one that works everywhere else: don't ask the model to remember, give it the source of truth to read.",
      },
      { type: "h", text: "Grounding the agent" },
      {
        type: "p",
        text: "We index the artefacts engineers already write — product requirement docs, OpenAPI schemas, component contracts and past defects — into a vector store. Before generating a single step, the agent retrieves the passages relevant to the flow under test and conditions on them. The result is a script grounded in this release, not in the model's training data.",
      },
      {
        type: "code",
        file: "retriever.py",
        code: `context = retriever.search(
    query=f"acceptance criteria for {flow}",
    k=8,
)
steps = generate_test(flow, context=context)`,
      },
      { type: "h", text: "Self-healing selectors" },
      {
        type: "p",
        text: "Grounding also makes healing far more reliable. When a locator breaks, the agent re-retrieves the current DOM and the component contract, then reconciles the two. Because it reasons over the real structure instead of guessing, the proposed fix usually holds — and every heal is logged for a human to confirm or reject.",
      },
      {
        type: "p",
        text: "PRDs to test scripts isn't a party trick. It's the shortest path to coverage that tracks the product instead of lagging weeks behind it.",
      },
    ],
  },
  {
    slug: "scaling-ai-testing-across-25-engineers",
    date: "2026-01-09",
    title: "Scaling AI Testing Across 25+ Engineers",
    tag: "Leadership",
    read: "4 min",
    excerpt:
      "Tooling is the easy part. Standards, review culture and trust are what actually scale.",
    body: [
      {
        type: "p",
        text: "Handing a powerful agent to one engineer is a demo. Handing it to twenty-five and keeping quality consistent is an organisational problem. The tooling was the easy 20%.",
      },
      { type: "h", text: "Standards before speed" },
      {
        type: "p",
        text: "Before scaling adoption we agreed on the boring things: how agents are prompted, where grounding context lives, what a \"healed\" test must prove before it merges, and which flows agents are not allowed to touch. Shared patterns meant an agent-generated test from one team read like one from any other.",
      },
      { type: "h", text: "Review the agents, not just the code" },
      {
        type: "p",
        text: "We treat agent behaviour as a reviewable artefact. Every generation and heal is traceable, and code review covers the reasoning as much as the diff. That kept trust high — engineers adopt what they can inspect, and quietly route around what they can't.",
      },
      {
        type: "p",
        text: "Scaling AI testing is a leadership exercise dressed up as a tooling one. Get the standards and the review loop right, and the velocity takes care of itself.",
      },
    ],
  },
];

export function getPost(slug: string): Post | undefined {
  return blogPosts.find((p) => p.slug === slug);
}
