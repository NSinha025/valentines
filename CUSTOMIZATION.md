<!-- 
🎯 CUSTOMIZATION TEMPLATE
Save this file and follow the steps to personalize your Valentine's website
-->

<!---- STEP 1: Update the YES page messages ---->

In yes.html, find these sections and customize:

Main Title Options:
✓ "You Make My Ordinary Days Special ✨"
✓ "Every day with you is my favorite 💕"
✓ "From now on, every Valentine is ours ❤️"
✓ "You make life beautiful, [Name] 💖"

Subtitle Options (Romantic tag):
✓ "Happy Valentine's, my love 💖"
✓ "Forever with you 💕"
✓ "All my love, always 💗"
✓ "You're my favorite person 💞"

Bottom Text Options:
✓ "Every day with you is my favorite"
✓ "I knew you'd say yes!"
✓ "I love you more every day"
✓ "You're my greatest blessing"


<!---- STEP 2: Customize Colors ---->

In style.css, find the background gradient (around line 40):

Default (Pink → Purple):
background: linear-gradient(135deg, #ffd6e8 0%, #c084d0 100%);

Other Options:

Red Romance:
background: linear-gradient(135deg, #ffe0e0 0%, #c41e3a 100%);

Soft Pastel:
background: linear-gradient(135deg, #ffd4e5 0%, #dda0dd 100%);

Ocean Vibes:
background: linear-gradient(135deg, #e0f6ff 0%, #87ceeb 100%);

Sunset:
background: linear-gradient(135deg, #ffe5cc 0%, #ff6b6b 100%);


<!---- STEP 3: Update Button Colors ---->

YES Button (around line 130):
Default: linear-gradient(135deg, #c84b8a 0%, #e74c7c 100%)

Change to:
Pink: linear-gradient(135deg, #ff69b4 0%, #ff1493 100%)
Red: linear-gradient(135deg, #dc143c 0%, #c41e3a 100%)
Purple: linear-gradient(135deg, #9932cc 0%, #6a0dad 100%)


<!---- STEP 4: Photo Tips ---->

Best Photo Sizes:
- Floating photos (background): 150x150px minimum
- Celebration photos: 120x120px minimum
- Higher resolution = better quality

How to prepare photos:
1. Find your favorite photos together
2. Crop to square (150x150 or larger)
3. Save as: pic1.jpeg, pic2.jpg, pic3.jpg
4. Place in /assets/ folder

Free image editors:
- Pixlr.com
- Canva.com (search "square photo")
- Online-convert.com


<!---- STEP 5: Animation Tweaks ---->

In script.js, find setTimeout() functions:

Change confetti timing:
setTimeout(() => { confetti(...) }, 300);
              ↑ Change this number (milliseconds)
     300ms = immediate
     500ms = slight delay
     1000ms = 1 second delay

Change celebration message timing:
Around line 150, you'll see animation delays

To make photos appear faster: reduce the delay numbers


<!---- STEP 6: Font Customization ---->

In index.html and yes.html, we use:
- Poppins (main font - clean & cute)
- Pacifico (script font - romantic)

Want different fonts?
1. Go to fonts.google.com
2. Pick your fonts
3. Copy the link tag
4. Replace the lines in both HTML files

Popular Valentine choices:
- Pacifico (already included - romantic)
- Dancing Script (very romantic)
- Playfair Display (elegant)
- Caveat (handwritten)


<!---- STEP 7: NO Button Behavior ---->

The NO button messages in script.js (around line 10):

Current tooltips:
"Oops 😜 try again"
"Nice try 👀"
"That's not an option 😌"

Change to your own:
"Keep going! 😄"
"Not this time! 💕"
"I dare you to try YES!"


<!---- STEP 8: Add Music ---->

In yes.html, before </body> tag, add:

<audio autoplay loop>
    <source src="path/to/your-song.mp3" type="audio/mpeg">
</audio>

Find free romantic music:
- YouTube Audio Library (youtube.com/audio)
- FreePD.com
- BenSound.com (free with credit)


<!---- STEP 9: Quick Testing Checklist ---->

Before sharing:
✓ Open index.html - Does it look good?
✓ Click NO - Does it run away? 😈
✓ Click YES - Does confetti explode?
✓ Check photos - Are they visible?
✓ Test on phone - Responsive?
✓ Read all text - Personalized?
✓ Try different browsers - Works everywhere?


<!---- STEP 10: Deployment Checklist ---->

Before deploying to Netlify/GitHub:
✓ All 3 photos in assets/ folder
✓ All HTML, CSS, JS files present
✓ Messages customized
✓ Colors match your theme
✓ Tested locally and looks amazing
✓ Folder structure correct


<!---- FINAL TOUCHES ---->

Make it extra special:
✓ Use YOUR photos (not stock images!)
✓ Personalize the message with HER name
✓ Choose colors that match her style
✓ Add music that means something to you
✓ Test on your own phone first
✓ Send with a personal message


---

Questions?
- All files are plain text - you can edit them in any text editor
- Colors: Google "hex color picker" to find codes
- Photos: Any JPG/PNG/JPEG format works
- Keep the folder structure the same

Good luck! Make her smile! 💕
