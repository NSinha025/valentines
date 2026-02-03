# 💕 Will You Be My Valentine? 💕

A romantic, playful, and interactive Valentine's Day website that's impossible to say no to!

## 🎯 Features

✨ **Playful Main Page**
- Soft floating photos in background
- Cute question in a glassmorphic card
- Bold YES button with hover glow
- Shy NO button that runs away from your cursor 😈
- Fun tooltips when you try to click NO

🎉 **Celebration Page**
- Confetti burst animation
- Beautiful rose emoji entrance
- Photos fade in with staggered timing
- Floating hearts animation
- Sweet romantic message
- Heart cursor throughout

📱 **Fully Responsive**
- Beautiful on desktop, tablet, and mobile
- Smooth animations on all devices
- Touch-friendly buttons

## 📁 Project Structure

```
valentine/
├── index.html          # Question page
├── yes.html            # Celebration page  
├── style.css           # All animations & styling
├── script.js           # Interactivity & confetti
├── README.md           # This file
└── assets/
    ├── pic1.jpeg       # Photo 1
    ├── pic2.jpg        # Photo 2
    └── pic3.jpg        # Photo 3
```

## 🚀 How to Use

### Local Testing
1. Open `index.html` in your browser
2. Click YES to see the celebration 🎉
3. Try to click NO and watch it run away 😜

### Deploy to Netlify (Free & Easy)
1. Go to [netlify.com](https://netlify.com)
2. Sign up or login
3. Drag & drop the `valentine` folder
4. Done! Get your live link
5. Send her the link with: "Open this when you're alone ❤️"

### Deploy to GitHub Pages
1. Push to GitHub repository
2. Go to Settings → Pages
3. Select main branch as source
4. Your site is live!

## 🎨 Customization

### Change the Message
Edit the text in `yes.html`:
```html
<h1 class="celebration-title">Your custom message ✨</h1>
```

### Change Colors
Edit the gradient in `style.css`:
```css
background: linear-gradient(135deg, #ffd6e8 0%, #c084d0 100%);
```

### Add Your Own Photos
Replace `pic1.jpeg`, `pic2.jpg`, `pic3.jpg` with your photos:
- Make sure they're named exactly the same
- PNG, JPG, and JPEG formats all work

### Adjust Animation Speed
Change animation timing in `script.js` and `style.css`:
- Look for `animation-duration`, `animation-delay`, `transition` values
- All times are in seconds

## ✨ Animation Details

**Main Page:**
- Floating photos: Gentle vertical movement with rotation
- Card entrance: Fade + scale animation
- Text pulse: Subtle breathing effect
- Button hover: Scale and glow effect

**Celebration Page:**
- Confetti: Multiple bursts from different angles
- Rose: Scale from 0.8 → 1 with fade-in
- Photos: Staggered fade-in with delay
- Hearts: Float up and fade out continuously

## 💡 Pro Tips

1. **First Impression**: The playful NO button is the magic—it makes people smile and laugh
2. **Screenshots**: People will screenshot this, so make sure it looks beautiful!
3. **Send the Link**: Best sent when she can open it alone with good music vibes
4. **Her Photos**: Use your favorite photos together for maximum effect
5. **Personalize**: Add her name in the message for extra sweetness

## 📱 Browser Support

- ✅ Chrome/Edge (Latest)
- ✅ Firefox (Latest)
- ✅ Safari (Latest)
- ✅ Mobile browsers

## 🎵 Optional: Add Background Music

Add this to `yes.html` before `</body>`:
```html
<audio autoplay loop>
    <source src="path/to/romantic-song.mp3" type="audio/mpeg">
</audio>
```

## 🤝 Made with Love

Happy Valentine's Day! This website is designed to create a memorable moment. 

Remember: The best part isn't the website—it's the person you're asking. 💕

---

**Created:** February 3, 2026
**Built with:** HTML + CSS + Vanilla JavaScript
**No dependencies. Just pure romance. ❤️**
