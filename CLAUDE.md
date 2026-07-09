# CLAUDE.md — Pipeline Skeleton (throwaway)

## What this is

This is a **throwaway test project**. It is not the real product. It has nothing to do with "On Purpose," the family decision tool I'm actually building. It will be deleted the moment it has done its one job.

Its one job: **prove that a single change flows all the way through the real pipeline** — from a variable in Figma, through the real token toolchain, into a component, into a running app *and* a Storybook workshop, up through Git and GitHub, and out to a live deployed URL. I'm a UX designer and I want to *see and feel* the whole machine work end to end, once, on the dumbest possible cargo, before I build anything real.

The key rule that shapes everything below: **no shortcuts on the pipe, one piece of cargo.** Every station is built the *real* way — exactly as it would be in the production product — but only a single dumb colour token travels through it. When I later build the real design system, the pipe does not change; I just pour more tokens into the same machine.

So: one grey button, wired through the real toolchain. Then I change it to red at its source in Figma and watch the change flow through the whole pipe on its own. That's the entire project.

## The success test (definition of done)

**Phase 1 — grey.** A grey button that says "hello" is live on two real URLs: the app, and the published Storybook site. Every station below is connected the real way.

**Phase 2 — red.** I change *one value* — the colour variable, at its source in Figma — sync it through the real toolchain, and watch red flow: Figma variable → Tokens Studio → DTCG JSON → Style Dictionary → CSS variable → Tailwind → the button → the app → the Storybook doc → out to both live URLs. Without me editing any of those places by hand.

When red is live on both URLs, the project is done and we delete it.

## Prime directive: real pipe, one token

The whole value dies in one of two ways — either the *pipe* gets faked (then I've proven nothing about my real workflow), or the *cargo* gets real (then I've started building the actual product inside a test rig). Guard both edges.

**No shortcuts on the pipe.** Every join is built exactly as the real product would build it. Specifically, the Figma→code path is the full real toolchain (see below), Style Dictionary included. Do not substitute a "thinner" or cleverer mechanism to save time — the mechanism *is* the thing being tested.

**No scope creep in the cargo.** Ugliness is a *feature*. A plain grey box that says "hello" is exactly the right amount of button. The design system is exactly **one colour token**.

**Do NOT build any of this** (it's real-product content, not skeleton cargo):
- No real token *architecture* — no primitive/semantic/component tiers. The DTCG file holds one token, full stop.
- No decision-state vocabulary (Decided/Undecided/Revisit). That's the real product's first real design decision. Not here.
- No second component, no product logic, no data model, no routing, no state management.
- No gold-plating. The button and the token stay dumb; the *pipeline* is where all the realness lives.

## The stations — the pipeline in order

Connect these one at a time, in this order, each the real way.

1. **Figma variables** — one colour variable (e.g. `color/brand`), authored in Figma's native variables. This is the source of truth for the colour. It starts here, not in the code.
2. **Tokens Studio** — the Figma plugin, connected so it reads the Figma variable and represents it as a token in **DTCG** (W3C design-token) format. Configured to sync that token out to the repo (GitHub sync is the real, repeatable version) as a DTCG JSON file.
3. **DTCG JSON** — the token file living in the repo (e.g. `tokens/tokens.json`). Portable and agent-readable. This is the source format the rest of the toolchain reads.
4. **Style Dictionary** — a real build step (config + npm script) that reads the DTCG JSON and outputs CSS custom properties (e.g. a `tokens.css` with `--color-brand`). This build runs as part of the app/Storybook build so a token change regenerates the CSS.
5. **Tailwind** — configured to read those CSS variables, so a utility class (e.g. `bg-brand`) *means* the token, never a hardcoded hex.
6. **Button** — one React component, styled through the token class, rendering the text "hello". Nothing else.
7. **App** — renders the button. Runs on localhost via the Vite dev server.
8. **Storybook** — one story that imports the button and renders it in isolation, on its own port.
9. **Git / GitHub** — repo under my account `siggiux`. Conventional Commits (`feat:`, `fix:`, `chore:` …). Branch → commit → push → pull request.
10. **Vercel** — **two** deploy targets: the app, and the Storybook site, each at its own real URL. Preview deploy per pull request. The build runs Style Dictionary so a synced token change flows out automatically.

## The Figma → code join (built the real way)

This is the most important join in the whole project, because the agent-readable Figma-to-code token flow is the actual thesis of my real product. It is built with the full production toolchain, no shortcut — only the cargo is minimal.

The real path, in order:

- **Figma variables** are the source of truth. I author the colour there.
- **Tokens Studio** reads the Figma variable and syncs it, in **DTCG** format, to a JSON file in the repo (via its GitHub sync).
- **Style Dictionary** transforms that DTCG JSON into CSS custom properties as a build step.
- **Tailwind** consumes those CSS variables; the button is styled through the resulting token class.

**Source-of-truth direction (the one real sub-decision):** point Tokens Studio so that **Figma variables are the source** and it syncs *out* to the repo — not the other way around. This honours "author in Figma, where I design." It's slightly more setup than letting Tokens Studio own the tokens, and importing Figma variables may sit behind Tokens Studio's paid tier — flag that if it blocks setup.

**Explicitly NOT this join:** the Figma Dev Mode MCP live-read. That's a different capability (an agent assembling whole screens from a design) and a different thesis pillar. It is not the token-sync pipeline and must not be substituted for it here.

## Stack

- **Vite + React + TypeScript** — TS is a light touch; you write it, I just want to recognise it.
- **Figma variables** — token source of truth.
- **Tokens Studio** — Figma → DTCG token sync into the repo.
- **DTCG JSON** — the portable token format in the repo.
- **Style Dictionary** — DTCG JSON → CSS variables, as a build step.
- **Tailwind** — reads the CSS variables.
- **Storybook** — the component workshop, deployed as its own site.
- **Git + GitHub** (`siggiux`) — Conventional Commits.
- **Vercel** — hosts both the app and the Storybook site; runs the token build.

## How to work with me

I'm a UX designer. On code, my goal is **literacy, not mastery** — I want to understand the *shape* of the pipeline and how the pieces connect, not become a programmer. So:

- **Explain each station as you connect it.** Name the part, say what it does and how it connects to the next one. Don't paste commands blind and don't run ahead — the understanding is the actual deliverable here, not the button.
- **Connect one station at a time.** Let me see each join work before moving to the next. When something's live, tell me how to look at it myself.
- **When there's a real fork, show me the options and your recommendation** — don't silently pick.
- **Guard the two edges:** if you're about to fake a join to save time, stop — build it real. If you're about to make the token or the button "nicer," stop — keep the cargo dumb.

That's it. One grey button, through the real toolchain. Then red. Then we delete it.
