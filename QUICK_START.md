# 🚀 Quick Start Guide

## 5-Minute Setup

### Step 1: Test Locally ✅
```bash
cd /Users/namansinha/Developer/valentines
# Simply open index.html in your browser
open index.html
```

### Step 2: Customize (Optional)

**Change the greeting message:**
- Edit `yes.html` → Find `<h1 class="celebration-title">`
- Replace with your message

**Change photos:**
- Replace `assets/pic1.jpeg`, `pic2.jpg`, `pic3.jpg` with your photos
- Keep the same filenames and formats

**Change colors:**
- Edit `style.css` → Find the gradient (line ~40)
- Change `#ffd6e8` and `#c084d0` to your favorite colors

### Step 3: Deploy (2 options)

**Option A: Netlify (Easiest)**
1. Go to https://app.netlify.com/drop
2. Drag the `valentine` folder here
3. Done! You get a live URL instantly

**Option B: GitHub Pages**
1. Create repo on github.com
2. Push the `valentine` folder
3. Go to Settings → Pages
4. Select main branch → Save
5. Your site is live at `username.github.io/valentine`

### Step 4: Share! 💕
Send her:
> "I made something special for you. Open this when you're alone ❤️"
> [your-live-url]

---

## 🎯 What Each File Does

- **index.html** → The question page (first thing she sees)
- **yes.html** → The celebration page (after she clicks YES)
- **style.css** → All the beautiful colors, fonts, and animations
- **script.js** → The playful NO button logic + confetti
- **assets/** → Your photos folder

---

## 🎨 Color Palette (Ready to Use)

Already set to romantic pink-to-purple gradient:
- Light Pink: `#ffd6e8`
- Deep Purple: `#c084d0`
- Button Pink: `#c84b8a`

Want to change? Google "color hex" + your favorite color!

---

## ⚡ Quick Customization Snippets

### Change the YES page title
In `yes.html`, find this line:
```html
<h1 class="celebration-title">You Make My Ordinary Days Special ✨</h1>
```

### Add her name
```html
<h1 class="celebration-title">You make my ordinary days special, [Her Name] ✨</h1>
```

### Speed up/slow down animations
In `style.css`, look for `animation-duration: 1s;` and change to:
- `0.5s` = faster
- `2s` = slower

---

## ✨ The Magic Moment

The NO button that runs away is the star of the show. When she tries to click it:
1. It slides away
2. A funny tooltip appears ("Oops 😜 try again")
3. She laughs
4. She clicks YES
5. Confetti explodes
6. She's won over 💕

---

## 🎬 Full Experience Flow

```
1. She opens the link
   ↓
2. Sees the question with floating photos
   ↓
3. Tries to click NO (it runs away! 😈)
   ↓
4. Laughs and clicks YES
   ↓
5. BOOM 🎉 Confetti + Rose + Messages
   ↓
6. She screenshots it
   ↓
7. She tells her friends
   ↓
8. You're legendary 🏆
```

---

## 📞 Support

Everything you need is in this folder. No installation needed. Just open `index.html` and start!

**Tech Stack:**
- HTML5 (structure)
- CSS3 (styling + animations)
- Vanilla JavaScript (interactivity)
- Canvas Confetti library (via CDN)

No frameworks. No build process. No complicated setup. Pure romance! ❤️

---

Happy Valentine's Day! 💕
