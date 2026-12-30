# RecallDeck

[**Live deployment**](https://recalldeck-piyush.onrender.com/) · [GitHub repository](https://github.com/PiyushPurohit10/RecallDeck) · [Test runs](https://github.com/PiyushPurohit10/RecallDeck/actions/workflows/verify.yml)

RecallDeck turns hard-to-remember coding problems into a daily revision queue. Record the key idea once, then try to reconstruct it before revealing your solution. Each recall rating changes the next review date.

## Try the live app

1. Open the [live site](https://recalldeck-piyush.onrender.com/). The free service may take a little time to wake up.
2. Choose **Try sample deck**. Three problems are due today and two are scheduled for later.
3. Select **Start review**, try the problem and reveal its solution. Grade your recall.
4. Open **Library**, find the reviewed problem and check its new date. Edit the hint, then refresh to verify the change.
5. Add your own problem, inspect the activity chart and download a JSON copy using the download icon. The trash button asks before removing a problem.

## How the MERN stack fits together

| Layer | Responsibility |
| --- | --- |
| React | Dashboard, review dialogs, filters, activity chart and local backup |
| Express | JSON routes, validation, version conflict responses and static assets |
| Node.js | Runs the API and shares scheduling logic with the browser |
| MongoDB | Stores one versioned document per browser deck with atomic writes |

The browser generates a random access key and sends it in an authorization header. The server uses a hash of that key to identify the deck. A stale edit receives HTTP 409. This is a single-browser classroom demo without account recovery. Avoid entering sensitive information.

## Scheduling

The first rating schedules **Again** in one day, **Hard** in two, **Good** in three and **Easy** in seven. Later ratings use the previous interval, up to 90 days. The queue changes by Indian calendar date. Seven-day recall is the share of recent reviews marked Good or Easy. Each problem keeps its latest 100 review events and a lifetime count.

## Run locally

Use Node 22.9+ or Node 24 with npm and a running MongoDB instance.

```sh
git clone https://github.com/PiyushPurohit10/RecallDeck.git
cd RecallDeck
npm install
npm run build
npm start
```

Open [localhost](http://localhost:3000). The default database is `recalldeck` on localhost port 27017. Copy `.env.example` to `.env` to override the URI, database name or port. Keep credentials out of Git. For an in-memory local preview, run `npm run demo` after installation.

## Deployment and storage

The live Render service builds the Dockerfile and checks [database readiness](https://recalldeck-piyush.onrender.com/health). If no external URI is configured, a loopback-only MongoDB process runs inside the container. **Container storage is temporary.** When a fresh server has no saved deck, the same browser can restore its last successful local backup. Clearing site data removes the access key and backup. The JSON export is a readable archive.

For durable server storage provide `MONGODB_URI` for a persistent database in the hosting environment. The public demo uses manual deployments from main. To reproduce the container locally, run `docker build -t recalldeck .` and `docker run --rm -p 10000:10000 recalldeck`.

## Verification

Run `npm test`. Set the environment variable `TEST_MONGODB_URI` to include the database contract test against a separate `recalldeck_test` database. CI starts MongoDB 8, runs tests, builds the React app and performs an HTTP smoke test against the production server. To repeat the last step locally, start the server and run `node scripts/smoke.js` in another terminal.

## Development

Built with AI assistance. The [commit history](https://github.com/PiyushPurohit10/RecallDeck/commits/main/) covers scheduling, validation, storage, API routes, the React interface, testing and deployment.
