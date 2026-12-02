# Topic-wise Learning Hub

An Angular learning tracker organized by subject and topic — no 100-day schedule, daily targets, or deadlines. Learn at your own pace alongside work.

## Pages

- **Learning Topics** (`/`) — all subjects grouped into expandable modules, with topic and subject-level progress.
- **Topic Detail** (`/topics/:categoryId/:topicId`) — checklist, prerequisites, practice items, interview questions, resources, notes, and Mark Complete.
- **Revision** (`/revision`) — DSA revision checkpoints, topics due for a 7-day refresh, completed topics, and interview questions to revisit.
- **Milestones** (`/milestones`) — auto-computed from topic completion.
- **Search** — `Ctrl/Cmd+K` from anywhere to search subjects and topics.

## Subjects

- .NET
- Azure Certifications and Azure Service Bus
- Angular
- DSA
- SQL
- Agentic AI & MCP
- Docker
- Kubernetes
- DevOps / Azure DevOps

## Progress and data

All learning content lives in `src/assets/learning-data.json`. The Topic Library groups records by `categoryId` → `topicId`. Progress is stored in the browser's `localStorage`, so it stays on the device/browser where you check items. Topic checklists, notes, and completion history are preserved when navigating between pages.

There are no calendar-based deadlines or required daily study hours. Pick any topic and continue whenever you have time.

To edit the plan, update `scripts/generate-data.mjs` and regenerate the JSON:

```bash
node scripts/generate-data.mjs
```

Or edit `src/assets/learning-data.json` directly.

## Development

```bash
npm install
ng serve
ng build
``

Navigate to `http://localhost:4200/`.

## Deploy to Vercel

The project is configured for Vercel. Set the root directory to `dsa-roadmap-tracker` if importing the repository root; the existing `vercel.json` contains the build and output settings.
