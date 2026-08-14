# web-clone

Two independent website clones, built with Next.js 16 (App Router) + Tailwind CSS v4 and
deployed as static assets on Cloudflare Workers.

| Site | Source | Live URL |
|------|--------|----------|
| Topview | `https://www.topview.ai/` | https://topview-clone.pikes779.workers.dev/ |
| LumeFlow | `https://www.lumeflow.ai/app/ugc-ads/` | https://lumeflow-clone.pikes779.workers.dev/ |

## Structure

```
web-clone/
├── topview/     # topview.ai 首页克隆（深色落地页）
└── lumeflow/    # lumeflow.ai UGC 广告编辑器克隆
```

Each folder is a self-contained Next.js app with its own `package.json`, dependencies,
and `wrangler.jsonc` — no npm workspaces.

## Running locally

```bash
cd topview    # or lumeflow
npm install
npm run dev
```

## Build & typecheck

```bash
cd topview    # or lumeflow
npm run typecheck
npm run build      # emits static export to ./out
```

## Deploy

```bash
cd topview    # or lumeflow
npx wrangler deploy
```

## Interactions included

- Scroll-reveal (IntersectionObserver) with staggered fade-up on section headings and cards
- Card hover lift / border glow / icon scale / play-button reveal
- topview: animated gradient blobs, shimmering banner text, FAQ accordion
- lumeflow: real image upload (click + drag-drop + preview), animated model/resolution
  selection, working language dropdown, History/Inspiration tab transition, gallery hover
