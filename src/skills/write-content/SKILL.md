# write-content

> Create and publish content following the Maelstrom Lab content system.

---

## When to Use

- Creating blog posts, articles, or X threads
- Any content task from `plan-daily-content`
- Turning company signals into distribution

## Content Types

| Type | Path | Word Count | Purpose |
|------|------|------------|---------|
| Blog post | `articles/YYYY-MM-DD-slug.md` | 800–1200 | SEO + thought leadership |
| X thread | `posts/YYYY-MM-DD-slug.md` | 3–8 tweets | Distribution + engagement |
| Thread | `posts/YYYY-MM-DD-slug.md` | 1–3 tweets | Quick signal |

## Procedure

### Step 1: Check the Content Brief

Was this task created from `plan-daily-content`? Read the brief:
- The angle / hook
- The target audience
- The CTA (what should the reader do?)

If no brief: identify the angle from the company signal.

### Step 2: Follow the SOUL.md Voice Guidelines

- Direct. Lead with the point.
- Write like you talk in a board meeting, not a blog post.
- Short sentences, active voice, no filler.
- No exclamation points unless genuinely worth celebrating.
- Skip the corporate warm-up.
- Use bullets, bold the key takeaway.

### Step 3: Write the Content

For blog posts:
1. Opening hook — what problem does this solve?
2. The main content — technical details, real examples
3. The key takeaway — one sentence
4. CTA or next step

For X threads:
1. Hook tweet — the controversial or surprising claim
2. Supporting tweets — proof, examples, data
3. Closing tweet — CTA or callback to hook

### Step 4: Save to the Right Path

Blog posts:
```
$COMPANY_HOME/projects/{project}/articles/YYYY-MM-DD-slug.md
```

X threads:
```
$COMPANY_HOME/projects/{project}/posts/YYYY-MM-DD-slug.md
```

### Step 5: Create Paperclip Task for Publishing

Create a task:
```
Title: Publish: {content title}
Status: todo
Project: content
```

Link the content file in the task description.

## Metadata Header

Every content file must have this header:

```markdown
*Published: YYYY-MM-DD*
*Company: Maelstrom Lab*
*Status: Draft | Ready for review | Published*
```

## Status Transitions

```
Draft → Ready for review → Approved → Published
```

Update the Paperclip task at each transition.
