# 💕 Our Love Story - For Adriana 💕

A Progressive Web App (PWA) love letter from Osvaldo to Adriana.

## 🚀 Quick Deploy to GitHub Pages (FREE)

### Step 1: Create a GitHub Account (if you don't have one)
1. Go to https://github.com
2. Sign up for a free account

### Step 2: Create a New Repository
1. Click the **+** button (top right) → **New repository**
2. Name it: `our-love-story` (or any name you want)
3. Keep it **Public** (required for free GitHub Pages)
4. Click **Create repository**

### Step 3: Upload Your Files
1. On the new repo page, click **"uploading an existing file"**
2. Drag ALL files from this folder into the browser:
   - `index.html`
   - `styles.css`
   - `script.js`
   - `manifest.json`
   - `sw.js`
   - `icons/` folder (with all the PNG files)
3. Click **Commit changes**

### Step 4: Enable GitHub Pages
1. Go to your repo's **Settings** tab
2. Click **Pages** in the left sidebar
3. Under "Source", select **Deploy from a branch**
4. Under "Branch", select **main** and **/ (root)**
5. Click **Save**
6. Wait 1-2 minutes, then your site will be live at:
   ```
   https://YOUR-USERNAME.github.io/our-love-story/
   ```

### Step 5: Send to Adriana! 💕
Send her the link! When she opens it on her phone:
- **iPhone**: Tap Share → "Add to Home Screen"
- **Android**: Tap menu (⋮) → "Add to Home Screen" or "Install app"

Now it looks and works like a real app! 📱

---

## 🔄 How to Update the Love Letter

When you want to add new content or make changes:

1. Edit the files on your computer (in this "My love" folder)
2. Go to your GitHub repo
3. Navigate to the file you changed
4. Click the **pencil icon** (Edit)
5. Paste your new code
6. Click **Commit changes**

OR (easier for multiple files):
1. Delete all files in the repo
2. Re-upload the updated folder

**Adriana will automatically see updates!** The app checks for new versions.

---

## 📁 File Structure

```
My love/
├── index.html      # Main HTML (all 9 scenes)
├── styles.css      # Styling and animations
├── script.js       # Game logic and effects
├── manifest.json   # PWA configuration
├── sw.js           # Service worker (offline support)
└── icons/          # App icons
    ├── icon-72.png
    ├── icon-96.png
    ├── icon-128.png
    ├── icon-144.png
    ├── icon-152.png
    ├── icon-192.png
    ├── icon-384.png
    └── icon-512.png
```

---

## 💡 Ideas for Future Updates

- Add background music 🎵
- Add more scenes with new memories
- Add anniversary date countdown
- Add a "Love Notes" section where you can add new messages
- Add photos of you two together
- Add a "Reason I Love You Today" daily message

---

## 🛠 Making Changes

### To change text:
Edit `index.html` - find the scene you want to change and update the text.

### To change colors:
Edit `styles.css` - the color variables are at the top:
```css
:root {
    --pink-hot: #FF69B4;   /* Main pink */
    --pink-deep: #FF1493;  /* Darker pink */
    /* etc... */
}
```

### To add a new scene:
1. In `index.html`: Copy an existing scene div and modify it
2. In `script.js`: Update `totalScenes: 9` to the new number
3. Add any special animations in the `triggerSceneAnimations()` function

---

## ❤️ Made with Love

Created with love for Adriana, the best thing to ever happen to Osvaldo.

- Osvaldo, your future husband 💍

---

*P.S. - Try the Konami code! ⬆️⬆️⬇️⬇️⬅️➡️⬅️➡️BA*
