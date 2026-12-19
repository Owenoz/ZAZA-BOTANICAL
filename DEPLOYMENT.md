# 🚀 Deployment Guide - ZAZA Botanical Website

This guide will help you deploy your ZAZA Botanical website to various hosting platforms.

## 📋 Pre-Deployment Checklist

Before deploying, make sure to:

- [ ] Replace emoji placeholders with real product images
- [ ] Update contact information (email, phone, address)
- [ ] Add real social media links
- [ ] Test all forms and interactive features
- [ ] Optimize all images (use tools like TinyPNG or ImageOptim)
- [ ] Add Google Analytics tracking code (optional)
- [ ] Set up custom domain name (optional)
- [ ] Add favicon files (icon-192.png, icon-512.png, favicon.ico)

## 🌐 Deployment Options

### Option 1: GitHub Pages (Free & Easy)

**Best for:** Quick deployment, version control

1. **Create a GitHub account** at [github.com](https://github.com)

2. **Create a new repository**
   - Click "New repository"
   - Name it: `zazabotanical-website`
   - Make it public
   - Don't initialize with README

3. **Upload your files**
   ```bash
   cd "/home/owenoz123/Desktop/ZAZA BOTANICAL"
   git init
   git add .
   git commit -m "Initial commit - ZAZA Botanical website"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/zazabotanical-website.git
   git push -u origin main
   ```

4. **Enable GitHub Pages**
   - Go to repository Settings
   - Scroll to "Pages" section
   - Source: Deploy from branch
   - Branch: main, folder: / (root)
   - Click Save

5. **Your site will be live at:**
   `https://YOUR-USERNAME.github.io/zazabotanical-website/`

### Option 2: Netlify (Free & Professional)

**Best for:** Automatic deployments, custom domains, HTTPS

1. **Sign up at** [netlify.com](https://www.netlify.com)

2. **Deploy via Drag & Drop:**
   - Click "Add new site" → "Deploy manually"
   - Drag the entire ZAZA BOTANICAL folder
   - Wait for deployment to complete

3. **Or deploy via Git:**
   - Connect your GitHub/GitLab repository
   - Netlify will auto-deploy on every push

4. **Configure custom domain:**
   - Go to Site settings → Domain management
   - Add your custom domain
   - Update DNS settings as instructed

5. **Your site will be live at:**
   `https://your-site-name.netlify.app`

### Option 3: Vercel (Free & Fast)

**Best for:** Lightning-fast performance, easy setup

1. **Sign up at** [vercel.com](https://vercel.com)

2. **Deploy:**
   - Click "New Project"
   - Import from Git or upload files
   - Click "Deploy"

3. **Your site will be live at:**
   `https://your-site-name.vercel.app`

### Option 4: Traditional Web Hosting

**Best for:** Full control, existing hosting plans

**Popular Hosting Providers:**
- Bluehost
- SiteGround
- HostGator
- GoDaddy
- Namecheap

**Steps:**
1. Purchase hosting and domain
2. Access cPanel or File Manager
3. Upload all files to public_html or www directory
4. Ensure index.html is in the root
5. Set correct file permissions (644 for files, 755 for folders)

**Via FTP:**
```
Use FileZilla or similar FTP client:
- Host: ftp.yourdomain.com
- Username: your-username
- Password: your-password
- Upload all files to public_html/
```

## 🔧 Post-Deployment Configuration

### 1. Set Up Custom Domain

**For GitHub Pages:**
- Add CNAME file with your domain
- Update DNS records:
  ```
  Type: CNAME
  Name: www
  Value: YOUR-USERNAME.github.io
  ```

**For Netlify/Vercel:**
- Follow their domain setup wizard
- They provide automatic HTTPS

### 2. Add Google Analytics

Add before `</head>` in index.html:
```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

### 3. Set Up Contact Form

**Option A: Formspree (Free)**
Update form action in index.html:
```html
<form action="https://formspree.io/f/YOUR_FORM_ID" method="POST">
```

**Option B: Netlify Forms**
Add `netlify` attribute to form:
```html
<form netlify>
```

**Option C: EmailJS**
Use JavaScript to send emails client-side

### 4. Optimize Images

Before deployment:
```bash
# Using ImageMagick (if installed)
mogrify -resize 1200x1200 -quality 85 images/*.jpg

# Or use online tools:
# - TinyPNG.com
# - Squoosh.app
# - ImageOptim (Mac)
```

### 5. Add Favicon

Create favicons at [realfavicongenerator.net](https://realfavicongenerator.net/):
- Upload your logo
- Download generated files
- Add to root directory
- Update `<head>` section in index.html

## 📊 Performance Optimization

### 1. Enable Caching
Add `.htaccess` file (for Apache servers):
```apache
# Browser Caching
<IfModule mod_expires.c>
  ExpiresActive On
  ExpiresByType image/jpg "access plus 1 year"
  ExpiresByType image/jpeg "access plus 1 year"
  ExpiresByType image/png "access plus 1 year"
  ExpiresByType text/css "access plus 1 month"
  ExpiresByType application/javascript "access plus 1 month"
</IfModule>

# Compression
<IfModule mod_deflate.c>
  AddOutputFilterByType DEFLATE text/html text/plain text/css text/javascript
</IfModule>
```

### 2. Minify Files
- CSS: Use [cssnano.co](https://cssnano.co/)
- JavaScript: Use [javascript-minifier.com](https://javascript-minifier.com/)
- HTML: Use [willpeavy.com/tools/minifier](https://www.willpeavy.com/tools/minifier/)

### 3. Use CDN
Link to CDN versions of libraries in production

## 🔒 Security Best Practices

1. **Enable HTTPS** (automatic with Netlify/Vercel)
2. **Add security headers** via hosting provider
3. **Regular backups** of your site files
4. **Keep dependencies updated** (if you add any)
5. **Sanitize form inputs** on backend

## 📱 Testing Your Deployed Site

After deployment, test:

- [ ] All pages load correctly
- [ ] Mobile responsiveness (use Chrome DevTools)
- [ ] All links work
- [ ] Forms submit properly
- [ ] Images display correctly
- [ ] Page load speed (Google PageSpeed Insights)
- [ ] Cross-browser compatibility
- [ ] Social media sharing preview

## 🛠️ Troubleshooting

### Site not loading?
- Check DNS propagation (can take 24-48 hours)
- Verify file paths are correct
- Check browser console for errors

### Images not showing?
- Ensure image paths are relative, not absolute
- Check file names (case-sensitive on Linux servers)
- Verify files were uploaded correctly

### Forms not working?
- Set up backend service (Formspree, Netlify Forms)
- Check JavaScript console for errors
- Verify email configuration

### Slow loading?
- Optimize and compress images
- Enable caching
- Use a CDN
- Minify CSS/JS files

## 📈 Marketing Your Website

After deployment:

1. **Submit to Google Search Console**
2. **Create Google My Business listing**
3. **Share on social media** (TikTok, Instagram, Facebook)
4. **Add to business directories**
5. **Start email marketing** campaign
6. **Consider paid advertising** (Google Ads, Facebook Ads)
7. **SEO optimization** - add keywords, meta descriptions
8. **Blog content** for organic traffic

## 💰 E-Commerce Integration

To add online shopping:

### Shopify
- Easiest option
- Monthly fees apply
- Use "Buy Button" to embed products

### WooCommerce
- WordPress plugin
- More control
- Requires WordPress installation

### Stripe
- Payment processing
- Requires backend setup
- Developer-friendly

### Square
- Simple payment links
- Good for small businesses
- POS integration available

## 📞 Support Resources

- **GitHub Pages**: [docs.github.com/pages](https://docs.github.com/pages)
- **Netlify**: [docs.netlify.com](https://docs.netlify.com)
- **Vercel**: [vercel.com/docs](https://vercel.com/docs)
- **Web.dev**: Performance guides

## 🎉 Congratulations!

Your ZAZA Botanical website is now live! Keep it updated with:
- New product additions
- Seasonal promotions
- Customer testimonials
- Blog posts about natural skincare

---

**Need help?** Contact your web developer or hosting provider's support team.

*Built with care for ZAZA Botanical* 🌿
