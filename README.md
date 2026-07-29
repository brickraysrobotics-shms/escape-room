# Escape Room Game Master Console

Real-time synced timer + hint/video cueing for two screens (control panel + player display).

## Deploy to Render.com (free)

1. Go to https://render.com and sign up / log in (GitHub login is easiest).
2. Put these files in a GitHub repo (or use Render's "Deploy from a public Git repository" and point it at a repo containing this folder).
   - Easiest path: create a new repo on GitHub, upload this whole folder (drag-and-drop on github.com works fine), commit.
3. On Render: **New +** -> **Web Service** -> connect that repo.
4. Settings:
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
   - **Instance Type:** Free is fine
5. Click **Create Web Service**. Wait ~1-2 min for the first deploy.
6. Render gives you a URL like `https://your-app-name.onrender.com` — that's your link.

## Using it on game day

1. On your laptop: open `https://your-app-name.onrender.com` -> click **Control Panel**.
2. On the display laptop: open the SAME url -> click **Player Display**.
3. Both just need a normal internet connection. No local network, no pairing, nothing installed on either laptop.

## One thing to know about Render's free tier

Free web services on Render "spin down" after ~15 minutes of no traffic, and take ~30-60 seconds to
wake back up on the next request. If you're not actively using it, load the page a minute or two
before the game starts so it's already awake. If that's a dealbreaker, Render's cheapest paid tier
($7/mo) keeps it always-on -- or just plan to open the page early.

## Running it locally to test first (optional)

If you have Node.js installed:

```
npm install
npm start
```

Then open http://localhost:3000 on your machine.
