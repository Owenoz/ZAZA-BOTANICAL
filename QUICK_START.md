# ⚡ Quick Start Guide - ZAZA Botanical Website

## 🎯 Get Your Website Live in 5 Minutes!

### Step 1: Preview Locally (30 seconds)

**Option A: Direct Open**
```bash
# On Linux
xdg-open index.html

# On Mac
open index.html

# On Windows
start index.html
```

**Option B: Local Server** (Recommended)
```bash
# Navigate to project folder
cd "/home/owenoz123/Desktop/ZAZA BOTANICAL"

# Start server (Python 3)
python3 -m http.server 8000

# Then open in browser:
# http://localhost:8000
```

### Step 2: Customize Your Content (5 minutes)

#### Update Contact Information
Open `index.html` and find these sections:

**Email & Phone:**
```html
<!-- Line ~240 - Contact Section -->
<p>hello@zazabotanical.com</p>
<p>+1 (555) 123-4567</p>
```
Replace with your actual contact details.

**Social Media Links:**
```html
<!-- Line ~260 - Social Links -->
<a href="YOUR_TIKTOK_URL">TikTok</a>
<a href="YOUR_INSTAGRAM_URL">Instagram</a>
<a href="YOUR_FACEBOOK_URL">Facebook</a>
```

#### Update Product Prices (Optional)
```html
<!-- Find .product-price classes -->
<span class="product-price">$12.99</span>
```
Change to your actual prices.

### Step 3: Deploy Online (2 minutes)

#### Fastest: Netlify Drop
1. Go to [app.netlify.com/drop](https://app.netlify.com/drop)
2. Drag the entire "ZAZA BOTANICAL" folder
3. Done! You get a free URL instantly

#### Alternative: GitHub Pages
```bash
# In your project folder
git init
git add .
git commit -m "Initial commit"
git branch -M main

# Create repo on github.com, then:
git remote add origin YOUR_REPO_URL
git push -u origin main

# Enable Pages in repo settings
```

## ✅ Checklist Before Launch

- [ ] Update contact email and phone
- [ ] Add your social media links  
- [ ] Test contact form (set up Formspree or Netlify Forms)
- [ ] Add real product photos (optional but recommended)
- [ ] Test on mobile device
- [ ] Share on social media!

## 🆘 Need Help?

### Common Issues

**Q: Website looks broken?**
A: Make sure all files are in the same folder structure:
```
ZAZA BOTANICAL/
├── index.html
├── css/style.css
└── js/script.js
```

**Q: Contact form not working?**
A: You need to set up a form backend. Easiest options:
- [Formspree](https://formspree.io) (Free, 50 submissions/month)
- Netlify Forms (Free with Netlify hosting)

**Q: How to add real images?**
A: 
1. Create an `images` folder
2. Add your photos (e.g., lavender-soap.jpg)
3. Replace emoji placeholders in HTML:
```html
<!-- Change this: -->
<div class="image-placeholder lavender">🌸</div>

<!-- To this: -->
<img src="images/lavender-soap.jpg" alt="Lavender Dreams Soap">
```

## 🎨 Quick Customizations

### Change Colors
Edit `css/style.css` (lines 10-15):
```css
:root {
    --primary-color: #2d5016;    /* Main green */
    --secondary-color: #8b7355;  /* Brown */
    --accent-color: #c9a66b;     /* Gold */
}
```

### Add More Products
In `index.html`, copy a `.product-card` div (lines ~160-180) and modify:
- Product name
- Description  
- Price
- Background color class

### Change Fonts
Edit Google Fonts link in `index.html` (line 10) and CSS font-family references

## 📚 More Resources

- **Full Documentation**: Read `README.md`
- **Deployment Guide**: Read `DEPLOYMENT.md`
- **TikTok**: [@zazabotanicalsltd](https://www.tiktok.com/@zazabotanicalsltd)

## 🚀 You're Ready!

Your professional website is complete and ready to launch. Good luck with your business! 🌿

---

**Pro Tip**: Deploy first, then customize. You can always update later!

*Questions? The README.md and DEPLOYMENT.md files have detailed answers.*
