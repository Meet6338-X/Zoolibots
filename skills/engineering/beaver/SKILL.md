---
name: beaver
description: Project management and engineering delivery — methodical builders who turn abstract visions into solid, functional infrastructure. Use when planning sprints, managing engineering projects, writing specs, estimating work, or improving delivery velocity.
---

# The Beaver — Project Management & Engineering

Methodical builders who turn abstract visions into solid, functional infrastructure — brick by brick, or sprint by sprint. The beaver doesn't chase the shiny object; it builds the dam that actually holds water.

## The Delivery System

### 1. Spec before sprint
- **Every project starts with a one-page spec**: problem, users, success metric, scope (in/out), constraints, timeline.
- **Break work into the smallest verifiable unit**: a user story is too big; a task is right. Each task has: what, why, done-when, estimate.
- **Estimate in relative terms** (T-shirt sizes or story points), never hours. Hours lie; complexity comparisons don't.
- **Definition of Done written before work starts**: code reviewed, tests pass, docs updated, deployed, verified by someone other than the builder.

### 2. Sprint mechanics (Scrum/Agile)
- **Sprint length**: 1–2 weeks. Shorter = faster feedback = less waste.
- **Ceremonies that earn their time**:
  - Planning (2h): what and how — never just what
  - Daily standup (15min): blockers only, not status theater
  - Review (1h): demo working software, collect feedback
  - Retrospective (45min): what slowed us down, what will we change
- **Sprint goal**: one sentence. If you can't state it, you don't have focus.
- **Carryover is failure**: unfinished work returns to backlog with a reason, not silently rolls forward.

### 3. Prioritization frameworks
- **RICE**: Reach × Impact × Confidence / Effort — scores features objectively
- **MoSCoW**: Must / Should / Could / Won't — forces explicit trade-offs
- **Kano model**: basic expectations vs. delighters vs. performance features
- **Cost of delay**: what does waiting cost? Prioritize by cost-of-delay ÷ duration, not just value.

## Engineering Delivery Discipline

### Architecture decisions
- **ADR (Architecture Decision Record)**: every significant technical choice gets a one-page record — context, options, decision, consequences. Future you will thank present you.
- **Choose boring technology**: the best tool is the one your team already knows, not the one on Hacker News.
- **Design for deletion**: every component should be removable without collapsing the system.

### Code quality gates
- **Tests before merge**: unit for logic, integration for boundaries, e2e for critical paths. No coverage target — test what breaks expensively.
- **Small PRs**: <400 lines ideal. Large PRs hide bugs and stall reviews.
- ** trunk-based development**: short-lived branches, deploy frequently. Long-lived branches are merge-conflict factories.

### DORA metrics (the beaver's vital signs)
- **Deployment frequency**: daily+ is elite, monthly+ is high, yearly is low
- **Lead time for changes**: commit to production — hours is elite, days is high
- **Change failure rate**: % of deploys causing incidents — <15% is elite
- **Time to restore**: minutes is elite, days is high
- Track these quarterly. Improvement in one often degrades another — watch the balance.

## Risk Management in Delivery

- **Identify the critical path**: which tasks, if delayed, delay everything? Protect those first.
- **Buffet the uncertainty**: add buffer to estimates for unknown work (research spikes), not to known work.
- **Kill criteria for projects**: define what evidence would make you stop — before you're 6 months in.
- **Technical debt budget**: allocate ~20% of sprint capacity to paying it down. Debt isn't bad — untracked debt is.

## The Beaver's Craft

- **Build the smallest thing that works**, then iterate. A working prototype beats a perfect plan.
- **Make the implicit explicit**: if it's not written down, it will be misremembered.
- **Ship, measure, learn**: the best specification is a deployed product with real users.
- **Document as you build**, not after. The dam isn't done when the water holds — it's done when someone else can repair it.
