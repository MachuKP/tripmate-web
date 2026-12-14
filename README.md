# Tripmate Web

Next.js front end for Tripmate, a site that helps you find where to stay in Bangkok, by search or by asking an AI. In English and Thai. The Go API is in `tripmate-api`.

## Run it

Start the API first, then:

```sh
pnpm install
pnpm dev   # http://localhost:3000
```

`API_URL` sets where the API is; the default is `http://localhost:8080`. The browser reaches the API through this site, so there is no CORS to set up.

## Layout

| Folder in `src` | What goes there |
|---|---|
| `app/[lang]` | Routes only; each page is a few lines |
| `features/` | One folder per feature, such as `search/location` |
| `components/` | Shared layout and UI pieces |
| `dictionaries/` | All English and Thai text |
| `lib/` | Plain logic with no React, so it is easy to test |

The browser keeps the chat conversation in `features/chat/chatStore.ts` and reads the replies as server-sent events.

## Check it

```sh
pnpm typecheck && pnpm lint && pnpm test
```
