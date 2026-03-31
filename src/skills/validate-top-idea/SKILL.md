# validate-top-idea

> Validate a product idea with the smallest high-signal experiment before committing to build.

---

## When to Use

- Product idea score ≥ 25 in discovery backlog
- Before creating engineering tasks
- After `discover-top-product-idea` produces a candidate
- When you need evidence before you invest in building

## Prerequisites

- Idea file exists at `$COMPANY_HOME/discovery/ideas/{slug}.md`
- Idea has a score and a monetization path identified

## Procedure

### Step 1: Load the Idea

Read the idea file. Extract:
- The problem being solved
- The proposed solution
- The target customer
- The monetization path
- The current score and confidence

### Step 2: Design the Smallest Test

Ask: *"What is the cheapest, fastest experiment that proves or disproves demand?"*

Valid tests (in order of preference):
1. **Landing page + waitlist** — $0, 1 day, validates interest
2. **X thread with a CTA** — $0, 2 hours, validates response
3. **Cold outreach to 10 users** — $0, 1 day, validates pain
4. **Waitlist page + ads** — $50, 3 days, validates conversion rate

Avoid: building anything before the test.

### Step 3: Create a Paperclip Validation Task

Create a task in the `validation` project:
```
Title: Validate: {idea name}
Status: todo
Goal: {the idea's parent goal}
```

In the task description:
- What test are you running?
- What does "validated" mean? (specific threshold)
- What's the deadline? (48h default)

### Step 4: Execute the Test

Run the experiment. Track:
- How many people signed up / responded?
- What was the conversion rate?
- What objections came up?

### Step 5: Review at Deadline

Does the signal justify moving forward?

| Signal | Decision |
|--------|----------|
| ≥ 10% conversion / positive responses | Advance to build |
| 5–10% conversion | Iterate on positioning, re-test |
| < 5% / negative responses | Kill or shelve |

## Output

- [ ] Updated idea file with validation results
- [ ] Paperclip task closed with outcome note
- [ ] Decision: advance / iterate / kill

## Example Validation Task

```
Title: Validate: AI Company Starter Kit
Test: Landing page + X thread + waitlist
Validation threshold: 50 signups in 48 hours
Deadline: 2026-04-02
Result: 127 signups → Advance to build
```
