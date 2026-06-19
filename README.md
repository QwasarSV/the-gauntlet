# 🚨 Capstone Incident: Helios Ops is Down

> **Status: PRODUCTION INCIDENT IN PROGRESS**
> A live operations dashboard is misbehaving. Customers and on-call operators are affected. You have been paged in. **Target time to resolution: ~4 hours.**

This is the capstone for the structured-thinking track. It is **deliberately broken.** Your job is to run the incident like a real engineer: triage it, find the real causes, fix the system, and write the post-mortem that stops it from happening again.

---

## The system

**Helios Ops** is the live dashboard for a regional package-delivery network. It reads the delivery feed and shows operators the health of the network: on-time rate, late deliveries, feed freshness, and any active alerts. It runs entirely in your browser — the "production feed" is generated client-side so the incident is identical for everyone and reproducible on every load.

## What operators are reporting (the symptoms)

Four separate complaints came in over 20 minutes. **No single cause explains all of them.**

1. **"The dashboard freezes for several seconds every time it refreshes."**
2. **"The numbers contradict each other — on-time rate looks perfect, but the late-delivery count is huge."**
3. **"Service is clearly degraded, but no alert ever fired. On-call had no idea."**
4. **"The feed stopped updating almost an hour ago and nothing flagged it as stale."**

There are **four interacting issues** behind these symptoms:

- a **performance bottleneck**
- a **logic bug**
- a **configuration error**
- **missing monitoring / alerting**

They feed into each other. Fixing one will not make the incident go away. That is the point.

---

## Your mission

Deploy every framework from the track:

| Framework | Use it to… |
|---|---|
| **Decomposition** | Break the incident into the four independent workstreams so you can attack them separately. |
| **5 Whys** | Drive each symptom down to a true root cause, not just the surface fix. |
| **Hypothesis-driven debugging** | Take the hardest bug (the contradictory numbers). Form a hypothesis, predict what you'd see, test it, repeat. |
| **Constraint analysis** | You have ~4 hours. Decide what must be fixed **now** vs. what becomes a post-mortem action item. |
| **Causal thinking** | Map the cascade: how does a slow refresh become "stale data," and how do the config + monitoring gaps turn a degraded service into a *silent* one? |
| **Estimation** | Predict the impact: how many late deliveries went unnoticed? How much faster is the dashboard after your fix? Put numbers on it. |

### Where to look

Everything you need to fix is in these files. You should **not** need to touch `lib/data.js` or `lib/prng.js` (those just simulate the production feed).

- `src/config.js` — runtime configuration (thresholds, SLA)
- `src/lib/metrics.js` — turns the feed into the numbers on screen
- `src/lib/monitoring.js` — knows how to evaluate alerts
- `src/App.jsx` — wires it all together each refresh

The code comments pose investigative questions to get you started. They tell you *where to look and what to ask* — they do **not** hand you the fix. Earning the fix is the assignment.

> **Two things worth knowing so you don't chase ghosts:**
> - The alert thresholds must end up at *sane* values (e.g. on-time alerts below ~85%). Setting a threshold *above* 100% would technically make an alert fire on the broken 100% reading — but that's a wrong fix that would also scream on a perfectly healthy network. Fix the cause, not the symptom.
> - The swallowed-error log only fills up if a refresh actually throws. On this seeded feed it normally won't, so a wired-up but empty error log is expected. The error-handling gap is still a real finding for your post-mortem — note it even though it stays quiet here.

---

## Deliverables

1. **A fixed system.** All four symptoms resolved, verifiable in the browser: fast recompute, numbers that agree, real alerts firing, staleness detected.
2. **A post-mortem.** Fill in [`POSTMORTEM.md`](./POSTMORTEM.md): timeline, root cause for each issue (with your 5 Whys), what you fixed now vs. deferred and why, the causal cascade, your impact estimates, action items, and lessons learned. **This is where the deepest grade lives.**

---

## Run it locally

```bash
npm install
npm run dev
```

Open the printed URL (usually http://localhost:5173). You'll see the broken dashboard. Edit the source files; the page hot-reloads. When you think you've fixed something, watch the **Status panel** at the top — it's your ground truth.

To check a production build:

```bash
npm run build
npm run preview
```

---

## Deploy your fixed dashboard to GitHub Pages

The repo ships with a deploy workflow, so this is mostly clicks:

1. **Fork** this repository to your own GitHub account.
2. In your fork, go to **Settings → Pages**.
3. Under **Build and deployment → Source**, choose **GitHub Actions**.
4. Push a commit to `main` (your fixes count). The **Deploy to GitHub Pages** workflow runs automatically — watch it in the **Actions** tab.
5. When it's green, your live URL appears in the Actions run summary and on the Pages settings page:
   `https://<your-username>.github.io/<your-repo-name>/`

> **Why it just works:** `vite.config.js` uses `base: './'` (relative asset paths), so your fork deploys correctly no matter what you name the repo. You don't need to edit any config to deploy.

If the Actions tab says workflows are disabled on your fork, click **"I understand my workflows, go ahead and enable them."**

---

## How you'll be assessed

A fixed dashboard with a shallow post-mortem is a partial pass. The post-mortem — your reasoning, your root causes, your cascade map, and your estimates — is the heart of the grade. Show your thinking.

Good luck. The pager is loud. 📟
