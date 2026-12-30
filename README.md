# FOFA ARENA

Live multi-sport scores, real-time telemetry, fantasy rosters, and watch parties — styled with an editorial-monospace & tactile manila-folder design system.

- **Live Website**: https://aryaankkadam.github.io/fofa-arena/
- **Repository**: https://github.com/aryaankkadam/fofa-arena

## Features
- **Live Multi-Sport Scoreboards**: Auto-refreshing (30s) live scores, schedules, and results for Football (10 major leagues), Cricket, Formula 1, Basketball, Tennis, Baseball, Hockey, and NFL via ESPN & Jolpica Ergast APIs.
- **Tactile Folder Index**: Stacked curved manila-folder navigation (`01 LIVE SCORES`, `02 FIXTURES`, `03 STATS & ROSTERS`, `04 WATCH PARTY`) with `Martian Mono` typography and interactive index badges.
- **Watch Party & Streams**: Co-watch rooms, live stream embeds, and OBS RTMP/HTTP-FLV integration.

## Local Development
```bash
# Install & run backend (serves built frontend + live APIs on port 3000)
cd backend && npm install && npx prisma generate && node server.js

# Run frontend dev server
cd fantasy-league && npm install && npm run dev
```
