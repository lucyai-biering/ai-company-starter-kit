# discover-opportunities

> Turn company signals into monetizable product opportunities, score them, and persist to the discovery backlog.

---

## When to Use

- Running the daily CEO review and looking for new opportunities
- After a company milestone that creates new signals
- Weekly discovery session
- When a new market observation needs to be captured

## Signals vs Opportunities

A **signal** is raw data: a complaint on Reddit, a competitor's pricing change, a customer's question. An **opportunity** is a monetizable interpretation of a signal.

Not every signal becomes an opportunity. Use this skill to convert signals into scored, persisted opportunities.

## Procedure

### Step 1: Collect Today's Signals

Sources of signals:
- `$COMPANY_HOME/progress/YYYY-MM-DD.md` — yesterday's company activity
- `$COMPANY_HOME/discovery/signals/` — captured signals
- Reddit, HN, Twitter — competitor discussions, customer pain points
- Internal: what customers are asking for

### Step 2: Interpret Each Signal

For each signal, ask:
- What problem does this reveal?
- Who has this problem and do they pay to solve it?
- How would we monetize it? (SaaS, one-time, ads, affiliate?)
- What's the closest existing solution and why is ours different?

### Step 3: Score Each Opportunity

Use the scoring rubric:

| Dimension | 0 | 1 | 2 | 3 |
|-----------|---|---|---|---|
| Problem size | Theoretical | Small niche | Real market | Huge |
| Monetization clarity | Vague | Some path | Clear path | Proven model |
| Differentiation | None | Marginal | Clear | Category-defining |
| Execution speed | Months | Months | Weeks | Days |
| Our fit | No | Maybe | Likely | Perfect |

**Score ≥ 8**: Pursue now
**Score 5–7**: Keep in backlog, revisit at milestone
**Score < 5**: Archive

### Step 4: Persist to Discovery Backlog

Save to: `$COMPANY_HOME/discovery/ideas/YYYY-MM-DD-{slug}.md`

```markdown
# {Idea Name}

## Signal
{What triggered this}

## Problem
{What problem we're solving}

## Solution (v1)
{The simplest version that validates demand}

## Target Customer
{Who pays}

## Monetization
{How we make money}

## Differentiation
{Why us vs existing solutions}

## Score
- Problem size: 2
- Monetization: 2
- Differentiation: 2
- Speed: 2
- Fit: 2
- **Total: 10/15**

## Status
- [ ] Validated
- [ ] In build
- [ ] In market

## Next Action
{What to do next}
```

### Step 5: Update `$COMPANY_HOME/discovery/index.json`

Add the new idea to the index:

```json
{
  "ideas": [
    {
      "slug": "YYYY-MM-DD-idea-slug",
      "title": "{Idea Name}",
      "score": 10,
      "status": "backlog",
      "created": "YYYY-MM-DD"
    }
  ]
}
```

Merge duplicates if a similar idea already exists. Never create redundant files.

## Output

- New idea file in `$COMPANY_HOME/discovery/ideas/`
- Updated `index.json`
- Paperclip task for next validation step
