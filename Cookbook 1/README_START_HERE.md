# CookBook — How To Run (Read This First)

## First time setup (run these once)

Open ONE terminal inside the `cookbook` folder and run:

```
npm run install:all
```

This installs everything for both backend and frontend.

---

## Every time you want to start the app

Just ONE command:

```
node start.js
```

That's it. It will:
1. Start the backend on port 5000
2. Insert all 166 recipes from your dataset automatically
3. Start the frontend on port 5173

Then open your browser: **http://localhost:5173**

Press Ctrl+C to stop everything.

---

## Requirements
- Node.js installed
- MongoDB running (make sure it's started)
