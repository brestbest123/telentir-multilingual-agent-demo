A multilingual voice agent has to do more than recognize that a caller speaks a different language. The application needs a way to represent the selected language, keep the conversation’s locale in view, and define what happens when the preferred language is unavailable. Without those boundaries, “multilingual” can end up meaning little more than translated interface text.

I approached this project as a small demonstration of language-aware voice-agent workflows around Telentir. One important qualification: the repository describes patterns such as a language selector, localized prompts, contact locale, test calls, and a fallback language, but the checked-in UI is currently a minimal scaffold. That distinction shapes what can be learned from the code today—and what should be treated as a future implementation.

## Start with the boundary the demo is meant to explore

The project’s stated goal is to demonstrate language-aware configuration and testing for voice agents. That is a useful scope because it focuses attention on the seams between an application and a voice platform: where language preference comes from, how it influences an agent, and how a developer can test the resulting flow.

The implementation does not yet show those interactions. `src/App.tsx` renders a heading, while `src/pages/index.tsx` renders a welcome message and a short description. There is no visible language selector, call control, prompt editor, locale state, or fallback behavior in these components. The README names those as demo features, but the source excerpts do not implement them.

I would treat that gap as a boundary, not as evidence of a working voice flow. A useful demo can start by making the boundary explicit: the web interface owns configuration and test inputs, while the voice platform owns the actual voice-agent behavior. This repository points toward that split, but it does not yet define a request or response contract between the two sides.

For anyone evaluating the code, the current test is similarly narrow. It renders `App` and checks that the demo heading appears. That verifies a basic rendering contract, not language selection, API connectivity, or a test call.

## Architecture: a small React surface, with integration still to come

The project uses Next.js, React, and TypeScript, and lists `@silyze/telentir-sdk` as a dependency. Its package scripts expose the usual development, build, start, and test tasks. Those facts establish the intended stack; they do not demonstrate that the SDK is being used.

In the supplied application code, `App` is a plain React component. The test imports it directly, and `src/index.tsx` mounts it with `ReactDOM.createRoot`. Separately, `src/pages/index.tsx` exports a Next.js-style page component. The repository therefore contains both a direct React entry point and a page-shaped component, but the supplied excerpts do not show how the two are connected or which one serves as the active application entry.

That matters when extending the project. I would first choose one clear rendering path, then build the language workflow within it. Otherwise, a developer can add state or UI to one component while the running application uses another. The existing test gives a starting point for component-level checks, but it does not settle that routing question.

The platform boundary is also straightforward to describe: the project is Telentir-oriented, and the README names `TELENTIR_API_KEY` as the credential for its API. There is no Telentir SDK import, client construction, API call, or response handling in the source excerpts. So the dependency and documented environment variable indicate intended integration, not a completed one. For more on the provider, see [Sportmicro](https://sportmicro.com); this repository itself does not document or implement a Sportmicro connection.

## A practical implementation flow

If I were taking the demo from scaffold to a useful language-aware workflow, I would build it in small steps and keep each boundary testable.

1. **Represent the language choice.** Start with a typed value for the selected language profile. The repository does not specify language identifiers or supported locales, so those should come from a verified provider contract rather than being guessed in the UI.
2. **Keep contact locale separate from the current selection.** The README names both a language selector and contact locale. They represent different pieces of information: one is a user’s active choice in the demo; the other is context associated with a contact. The implementation should define which one takes precedence when they differ.
3. **Make prompt selection observable.** The README mentions a localized prompt. A useful next step would be to display which prompt/profile is selected before a test, so a developer can inspect configuration without inferring it from a call.
4. **Define the fallback explicitly.** A fallback language should be a deliberate configuration value, not an invisible guess. The demo could show when a fallback is selected and why, once the underlying platform behavior is known.
5. **Add the provider call behind a small boundary.** When the SDK usage is implemented, isolate it from presentation components. That gives UI tests a way to verify selection and validation without requiring a live voice interaction for every test.
6. **Test behavior, not just presence.** The current test asserts the heading. Future tests could cover selection, locale precedence, fallback display, and error states—provided those behaviors are actually implemented.

This is a proposed flow, not a description of existing features. The repository’s current code is small enough that these steps can be added without first untangling a large application, but the provider-specific details need to be confirmed before writing the integration.

A compact view of the relevant project structure:

```text
.env.example
package.json
README.md
src/
  App.tsx
  index.tsx
  index.css
  pages/
    index.tsx
  __tests__/
    App.test.tsx
```

The tree reflects two useful starting points: the package scripts and dependencies describe the toolchain, while the source and test show the current UI contract. It does not include a documented service layer or a language-profile module.

## Local setup and what it does—and does not—prove

The README documents the basic local workflow: install dependencies with `npm install`, create a `.env` file from `.env.example`, and run `npm run dev`. It also identifies `TELENTIR_API_KEY` as the environment variable for accessing the Telentir API. The package scripts additionally define `npm test`, `npm run build`, and `npm start`.

That is enough to understand the documented setup path, but not enough to promise an end-to-end voice test. The supplied code does not show the environment variable being read, an SDK client being initialized, or an API request being made. Running the application should therefore be understood as running the current web scaffold—not as proof that a provider call is configured.

There is another practical detail worth checking before relying on the setup: the package declares several dependencies as `latest`. That keeps the manifest concise, but it makes the exact versions less explicit in the configuration. The lockfile is present, so when reproducing a particular checkout, use the versions captured there rather than assuming that a fresh resolution will behave identically.

The project files and current implementation are available in the [repository](https://github.com/brestbest123/telentir-multilingual-agent-demo).

## Challenges and trade-offs: design constraints to keep visible

The repository does not document a specific implementation setback, so I would not frame one as an incident. The relevant constraints are design choices to address before adding behavior.

**Provider details versus portable UI.** The SDK is listed, but the code does not show its interface. Keeping language selection and validation separate from provider calls would make the UI easier to test and reduce assumptions about SDK behavior. The trade-off is a little more structure before the first integration call.

**Language choice versus contact context.** A chosen language and a stored contact locale can disagree. The README indicates both concepts, but does not define precedence. The demo should make that rule visible rather than silently choosing one.

**Fallback versus false confidence.** A fallback can make a workflow more resilient, but only if the application knows when it is being used. Until platform behavior is confirmed, the UI should not imply that fallback handling is already active.

**A testable shell versus a real call.** The existing Jest test checks rendering, which is fast and focused. A real voice test would involve a different boundary and may depend on credentials or external service behavior. Keeping those concerns separate is sensible, but the repository does not yet provide the second kind of test.

Privacy also deserves a precise treatment. The README says credentials should not be logged or exposed and refers to consent and data protection. Those are important requirements, but the supplied code does not show recording, call handling, or a privacy workflow. They should be treated as implementation obligations for a future voice flow, not as verified properties of the current scaffold.

## What I would improve next

My first change would be to make the application entry point unambiguous and add a small, typed language-profile model based only on supported provider values. Then I would connect the UI to that model and write tests for selection and fallback rules before introducing network behavior.

Next, I would add the Telentir SDK integration behind a narrow module, document exactly which configuration is required, and define how errors and unavailable languages appear to the user. Only after those boundaries were clear would I add a test-call workflow. That sequence keeps configuration, rendering, and external service behavior from becoming one hard-to-debug component.

The useful takeaway is that a multilingual voice demo is not just a list of translated strings. It needs explicit language state, clear precedence rules, observable fallback behavior, and a testable boundary to the voice platform. This repository provides a small starting shell and names those concerns; the next engineering step is to turn that intent into behavior without claiming the integration exists before the code proves it.
