# 💕 Our Love Story - For Adriana 💕

A Progressive Web App (PWA) love letter from Osvaldo to Adriana.

## 🌐 Live Site

**Adriana's Link:** https://ozziep-bot.github.io/our-love-story/

**How Adriana installs the "app" on her phone:**
- **iPhone**: Open link → Tap Share (↑) → "Add to Home Screen"
- **Android**: Open link → Tap menu (⋮) → "Install app"

---

## 🔄 HOW UPDATES WORK (Read This!)

### The Simple Version:
1. You edit files on your computer
2. You push changes to GitHub (one command)
3. Adriana opens the app and sees: *"Osvaldo updated your love letter! Refresh?"*
4. She taps refresh → sees your new content! ✨

### Why This Works:
This is a **Progressive Web App (PWA)**. It has a "service worker" that:
- Saves the app on her phone so it works offline
- Checks for updates every time she opens it
- Shows a popup when you've made changes

---

## 🚀 HOW TO MAKE UPDATES

### Option 1: Using Copilot CLI (Easiest!)
Just tell me what you want to change! For example:
- "Add a new scene about our first kiss"
- "Change the colors to blue"
- "Add background music"

I'll edit the files AND push to GitHub for you.

### Option 2: Command Line (3 Commands)
After editing files in `C:\Users\osval\OneDrive\Desktop\My love\`:

```powershell
cd "C:\Users\osval\OneDrive\Desktop\My love"
git add . && git commit -m "Update for Adriana 💕"
git push
```

That's it! Changes go live in ~30 seconds.

### Option 3: Edit on GitHub.com Directly
1. Go to https://github.com/OzzieP-bot/our-love-story
2. Click on any file (like `index.html`)
3. Click the ✏️ pencil icon (top right)
4. Make your changes
5. Click "Commit changes" (green button)
6. Done! Live in ~30 seconds.

---

## ⚠️ IMPORTANT: After Making Changes

After you update any file, you MUST also update the service worker version number so Adriana gets notified of the update:

1. Open `sw.js`
2. Find this line at the top: `const CACHE_NAME = 'adri-love-v1';`
3. Change `v1` to `v2` (or `v3`, `v4`, etc. - just increment it)
4. Save and push

This tells the app "hey, there's a new version!" and Adriana will see the update prompt.

---

## 📁 What Each File Does

| File | What It Does | When to Edit |
|------|--------------|--------------|
| `index.html` | All 9 scenes and text | Change words, add scenes |
| `styles.css` | Colors, fonts, animations | Change colors, sizes, effects |
| `script.js` | Click handling, particle effects | Add new animations |
| `manifest.json` | App name and icon settings | Change app name |
| `sw.js` | Caching and update detection | **Change version number after ANY update!** |
| `icons/` | App icons (home screen) | Replace with custom images |

---

## 💡 Ideas for Future Updates

| Idea | Difficulty | What to Ask Me |
|------|------------|----------------|
| Add background music 🎵 | Easy | "Add romantic background music" |
| New scene for a memory | Easy | "Add a scene about [your memory]" |
| Anniversary countdown | Medium | "Add countdown to our anniversary on [date]" |
| Add your photos | Medium | "Add a photo gallery scene" |
| Daily love notes | Advanced | "Add a daily rotating love message" |
| Birthday surprise | Easy | "Add a birthday scene for [date]" |

---

## 🛠 Making Changes Yourself

### To change text in a scene:
1. Open `index.html`
2. Find the scene (search for `scene-1`, `scene-2`, etc.)
3. Change the text inside `<p>` or `<h1>` tags
4. Save, commit, push!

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
1. In `index.html`: Copy an existing `<div class="scene">` and modify it
2. In `script.js`: Change `totalScenes: 9` to `totalScenes: 10`
3. Update `sw.js` version number
4. Push!

---

## 🔧 Troubleshooting

**Adriana doesn't see updates:**
- Make sure you changed the version in `sw.js`
- She may need to close and reopen the app
- On iPhone, she might need to clear Safari cache

**Site shows 404:**
- Wait 1-2 minutes after pushing (GitHub needs time to build)
- Check https://github.com/OzzieP-bot/our-love-story/actions to see build status

**Need help?**
Just ask me! I can see your code and make changes for you.

---

## ❤️ Made with Love

Created with love for Adriana, the best thing to ever happen to Osvaldo.

- Osvaldo, your future husband 💍

---

*P.S. - Try the Konami code! ⬆️⬆️⬇️⬇️⬅️➡️⬅️➡️BA*
