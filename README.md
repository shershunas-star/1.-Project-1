Local development

Start the dev server on a stable port (3002):

```bash
cd '/Users/anastasiiashershun/Documents/GroupBWT/AI Vibe coding/Site'
npm run dev:3002
```

If another process occupies the default port and you want to free it, you can identify and stop it (use carefully):

```bash
# Find process listening on port 3000 (example)
lsof -nP -iTCP:3000 -sTCP:LISTEN
# Kill by PID (replace <PID> with the actual number)
kill <PID>
```

If you prefer to force-stop any process on a port (use with caution):

```bash
lsof -nP -iTCP:3000 -sTCP:LISTEN -t | xargs kill -9
```

Notes

- The site will run at http://localhost:3002 when started with `npm run dev:3002`.
- The Digital Twin chat uses OpenRouter; if you see rate-limit errors (429), try again later or switch models in `app/api/chat/route.ts`.
