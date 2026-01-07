# Troubleshooting Guide

## Can't See the App in Google Chrome?

### Step 1: Make sure the dev server is running

Open a terminal in the project folder and run:
```bash
npm run dev
```

You should see output like:
```
  VITE v5.x.x  ready in xxx ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
```

### Step 2: Open the correct URL

Open Google Chrome and go to:
```
http://localhost:5173
```

**Important:** Make sure you're using `http://` (not `https://`) and the port is `5173`.

### Step 3: Check the browser console

1. Open Chrome DevTools (Press `F12` or `Cmd+Option+I` on Mac)
2. Go to the **Console** tab
3. Look for any red error messages
4. If you see errors, share them so we can fix them

### Step 4: Try these solutions

**If you see a blank page:**
- Hard refresh: `Cmd+Shift+R` (Mac) or `Ctrl+Shift+R` (Windows)
- Clear browser cache
- Try an incognito/private window

**If the page says "Connection refused":**
- Make sure the dev server is running (Step 1)
- Check if another app is using port 5173
- Try stopping the server (`Ctrl+C`) and restarting it

**If you see module errors:**
- Make sure all dependencies are installed: `npm install`
- Delete `node_modules` and reinstall: 
  ```bash
  rm -rf node_modules
  npm install
  ```

### Step 5: Verify the setup

Check that these files exist:
- ✅ `src/main.tsx`
- ✅ `src/App.tsx`
- ✅ `src/index.css`
- ✅ `index.html`

### Still not working?

1. Check the terminal where `npm run dev` is running for error messages
2. Share any error messages from the browser console
3. Make sure you're using a modern browser (Chrome, Firefox, Safari, Edge)
