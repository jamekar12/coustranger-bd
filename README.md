# CouStranger.bd

Anonymous 1-to-1 chat. No sign-up. Shows live online / chatting counts.

## Put it online (free, no Node.js needed on your PC)
1. github.com -> New repository -> "Add file" -> "Upload files": drag everything in this folder
   (server.js, package.json, render.yaml, public/ ...) -> Commit.
2. render.com -> New -> Web Service -> pick that repository.
   Build: `npm install`   Start: `npm start`   Plan: Free.
3. Open the .onrender.com link. Share it. On Android Chrome: menu -> Install app.

## Keep it awake (free plan sleeps after 15 min idle)
uptimerobot.com -> add an HTTP monitor for https://YOUR-APP.onrender.com/health every 5 minutes.

## Run on your PC
Install Node.js LTS, then in this folder: `npm install` then `npm start`, open http://localhost:3000
