# My SaaS Landing Page

Next.js 15 landing page with Stripe payments and Supabase auth.

Built with **Claude Code** using 4 specialized agents (planner, ui-agent, builder, reviewer).

## Project structure

```
my-project-demo/
├── CLAUDE.md              ← project-level instructions (every agent reads)
├── README.md              ← this file
├── package.json
│
├── .claude/
│   ├── agents/            ← 4 agents defining the workflow
│   │   ├── planner.md
│   │   ├── ui-agent.md
│   │   ├── builder.md
│   │   └── reviewer.md
│   └── skills/            ← behavior packages (coming next)
│
└── src/                   ← actual app code
```

## Workflow

```
kullanıcı isteği
    ↓
planner     → plan döner
ui-agent    → component brief döner
builder     → test + kod döner
reviewer    → kalite + güvenlik bulguları
    ↓
commit
```

## Getting started

```bash
# Install deps
npm install

# Dev
npm run dev

# Claude Code'u bu klasörde çalıştır
cd my-project-demo
claude
```

Claude Code açıldığında `/agents` yazarak 4 ajanın listede olduğunu doğrula.

## Agents

Details in `.claude/agents/` — each file has:
- YAML frontmatter (name, description, tools, model)
- System prompt (markdown instructions)

**Key design decisions:**

- No agent has the `Task` tool → agents cannot spawn subagents. Main Claude orchestrates.
- Each agent has minimum tools for its job (least-privilege principle).
- `planner` uses Opus (deeper reasoning); rest use Sonnet.
