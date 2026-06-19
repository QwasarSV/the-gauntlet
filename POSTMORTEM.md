# Post-Mortem: Helios Ops Incident

> Fill this in as you work the incident. A good post-mortem is **blameless** (focus on systems, not people), **specific** (numbers, file names, timestamps), and **actionable** (every root cause produces a follow-up). Replace every _italic prompt_ below with your own words.

---

## 1. Summary

_Two or three sentences a non-engineer could understand. What broke, who was affected, how long it lasted, and how you resolved it._

- **Incident commander (you):** _name_
- **Detected at:** _time / refresh #_
- **Resolved at:** _time_
- **Customer impact:** _e.g. late deliveries went unflagged for ~X minutes_

---

## 2. Timeline

_A chronological log of the investigation. Include when you observed each symptom, each hypothesis you formed, what you tested, and when you applied each fix._

| Time | Event |
|------|-------|
| _00:00_ | _Paged. Symptom: dashboard freezes on refresh._ |
| _00:0X_ | _Decomposed incident into 4 workstreams._ |
| _..._ | _..._ |

---

## 3. Decomposition

_How did you break the single "it's broken" into workable pieces? List the independent workstreams you identified and which symptom(s) each one owned._

1. _Performance — …_
2. _Correctness of numbers — …_
3. _Configuration — …_
4. _Monitoring / alerting — …_

---

## 4. Root causes (5 Whys)

_For each of the four issues, drive past the surface symptom to the real cause. Keep asking "why" until you hit something you'd actually change in the system or process. One chain per issue._

### Issue A — Performance bottleneck
- **Symptom:** _…_
- **Why?** _…_
- **Why?** _…_
- **Why?** _…_
- **Why?** _…_
- **Root cause:** _…_
- **Fix applied (file / change):** _…_

### Issue B — Logic bug (contradictory numbers)
- **Symptom:** _…_
- **Why? → Why? → … → Root cause:** _…_
- **Fix applied:** _…_

### Issue C — Configuration error
- **Symptom:** _…_
- **Why? → … → Root cause:** _…_
- **Fix applied:** _…_

### Issue D — Missing monitoring / alerting
- **Symptom:** _…_
- **Why? → … → Root cause:** _…_
- **Fix applied:** _…_

---

## 5. Hypothesis-driven debugging (the hardest bug)

_Pick the issue that needed the most detective work — most likely the contradictory numbers. Show your loop._

| # | Hypothesis | Prediction (what I'd see if true) | Test | Result |
|---|------------|-----------------------------------|------|--------|
| 1 | _…_ | _…_ | _…_ | _confirmed / rejected_ |
| 2 | _…_ | _…_ | _…_ | _…_ |

**Conclusion:** _what the evidence proved, and the fix it pointed to._

---

## 6. Causal cascade

_No single issue explained everything. Map how the four interacted. Why did a degraded service end up **silent**? What made one symptom hide another?_

```
[ Performance bottleneck ] --> slow refresh --> feed effectively "stale"
                                                      |
[ Config: stale/alert thresholds ] --------- never trips ----+--> NO ALERT
                                                      |
[ Missing monitoring wiring ] -------------- alerts never evaluated ---+
                                                      |
[ Logic bug: on-time pinned ~100% ] --- dashboard looks healthy --> nobody investigates
```

_Rewrite the above in your own words: which fix unblocks which, and why fixing only one issue would NOT have resolved the incident._

---

## 7. Constraint analysis — fix now vs. defer

_You had ~4 hours. Justify your triage._

| Issue | Fix now or defer? | Why | If deferred: mitigation |
|-------|-------------------|-----|--------------------------|
| Performance | _…_ | _…_ | _…_ |
| Logic bug | _…_ | _…_ | _…_ |
| Configuration | _…_ | _…_ | _…_ |
| Monitoring | _…_ | _…_ | _…_ |

---

## 8. Impact estimation

_Put numbers on it. Estimate and show your reasoning — order-of-magnitude is fine, but state your assumptions._

- **Deliveries affected / late but unflagged:** _estimate + how you got it_
- **Detection delay caused by the silent monitoring:** _…_
- **Performance improvement after fix:** _recompute went from ~___ ms to ~___ ms_
- **Real on-time rate vs. what the broken dashboard reported:** _e.g. actual ~__% vs. displayed ~100%_

---

## 9. Action items

_Concrete follow-ups so this can't recur. Assign an owner and a priority to each. Include things you deliberately did NOT fix during the incident._

| # | Action item | Owner | Priority |
|---|-------------|-------|----------|
| 1 | _Add an automated test that fails if on-time rate and late count disagree_ | _…_ | _P1_ |
| 2 | _…_ | _…_ | _…_ |

---

## 10. Lessons learned

_What went well, what went badly, and what surprised you. The single most important takeaway._

- **Went well:** _…_
- **Went badly:** _…_
- **Surprised us:** _…_
- **Biggest lesson:** _…_
