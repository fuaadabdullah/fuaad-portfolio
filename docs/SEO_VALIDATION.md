# SEO Validation Checklist

## ✅ Metadata Implementation

### Page Titles & Descriptions
All titles and descriptions are natural, human-written, and keyword-rich:

- **Home**: "Fuaad Abdullah | Economics × Engineering" — "Software for markets, automation, and AI. Economics undergraduate at Georgia State..."
- **Portfolio**: "Portfolio — Fuaad Abdullah" — "Selected engineering work in markets, automation, and AI..."
- **Services**: "Services - Fuaad Abdullah" — website, automation, and QuickBooks packages for small businesses
- **Resume**: "Resume – Fuaad Abdullah" — economics student working toward actuarial science and building trading, automation, and AI tools

### Open Graph Tags
- ✅ All pages have OG tags
- ✅ Image: 1200x630px (`/opengraph-image`; case studies use `/portfolio/[slug]/opengraph-image`)
- ✅ Proper alt text for images
- ✅ Site URL, locale, and type specified

### Twitter/X Card
- ✅ Card type: `summary_large_image`
- ✅ Image dimensions: 1200x630 (recommended)
- ✅ Creator handle: `@fuaadabdullah`
- ✅ Unique titles and descriptions per page

## 🔍 Validation Steps

### 1. Twitter/X Card Validator

**How to validate your Twitter card:**

1. Go to: https://cards-dev.twitter.com/validator
2. Enter your URL: `https://heyimfuaad.is-a.dev`
3. Click "Preview card"
4. Verify the card displays correctly with:
   - Title: "Fuaad Abdullah | Economics × Engineering"
   - Description: "Software for markets, automation, and AI..."
   - Image: OG image renders

**Note**: You may need to apply for Twitter/X developer access first. Alternative: Use the meta tag debugger below.

### 2. Facebook/Meta Debugger

Even if you're not using Facebook, this is a great OG tag validator:

1. Go to: https://developers.facebook.com/tools/debug/
2. Enter URL: `https://heyimfuaad.is-a.dev`
3. Click "Debug"
4. Check for errors in OG tags
5. Click "Scrape Again" to refresh cache

### 3. LinkedIn Post Inspector

1. Go to: https://www.linkedin.com/post-inspector/
2. Enter URL: `https://heyimfuaad.is-a.dev`
3. Verify preview renders correctly

### 4. Manual Testing

**Share your site and check preview:**

1. **Twitter/X**: Create a test tweet with your URL (don't publish)
2. **LinkedIn**: Create a test post
3. **Discord**: Paste URL in a private channel
4. **Slack**: Paste URL and check unfurl

### 5. Google Search Console

After you've added verification file:

1. Submit your sitemap: `https://heyimfuaad.is-a.dev/sitemap.xml`
2. Check "Coverage" report for indexed pages
3. Monitor "Enhancements" for structured data

## 🛠️ Validation Tools

### Browser Extensions
- **Meta SEO Inspector** (Chrome/Edge)
- **Twitter Card Validator** (Chrome)
- **Open Graph Preview** (Chrome/Firefox)

### Online Tools
- [OpenGraph.xyz](https://www.opengraph.xyz/) - OG preview
- [Metatags.io](https://metatags.io/) - All meta tags preview
- [Google Rich Results Test](https://search.google.com/test/rich-results)

## 📊 What to Check

### ✅ OG Image Checklist
- [ ] Image is 1200x630px (Twitter recommended size)
- [ ] Image is < 5MB (Twitter limit is 5MB)
- [ ] Image format is PNG or JPG
- [ ] Image has good contrast and readable text
- [ ] Image renders on share preview

### ✅ Metadata Checklist
- [ ] Page title is 50-60 characters
- [ ] Description is 150-160 characters
- [ ] Titles are unique per page
- [ ] Descriptions are unique per page
- [ ] No generic text ("Portfolio, resume, and services")
- [ ] Keywords naturally integrated

### ✅ Technical Checklist
- [ ] `metadataBase` is set to production URL
- [ ] OG image path is set (`/opengraph-image` or `/portfolio/[slug]/opengraph-image`)
- [ ] Twitter card type is specified
- [ ] `lang="en"` attribute on `<html>`
- [ ] Canonical URLs are correct

## 🎯 Expected Results

When someone shares `https://heyimfuaad.is-a.dev`:

**Twitter/X Card:**
```
┌────────────────────────────────────┐
│  [OG Image - Dark background]      │
│  Fuaad Abdullah                    │
│  Economics × Engineering           │
├────────────────────────────────────┤
│ Fuaad Abdullah | Economics × Engineering │
│ Software for markets, automation,    │
│ and AI...                            │
│                                    │
│ heyimfuaad.is-a.dev                      │
└────────────────────────────────────┘
```

**LinkedIn/Facebook:**
```
┌────────────────────────────────────┐
│  [OG Image - 1200x630]             │
├────────────────────────────────────┤
│ Fuaad Abdullah | Economics × Engineering │
│ Software for markets, automation,    │
│ and AI...                            │
│                                    │
│ HEYIMFUAAD.IS-A.DEV                      │
└────────────────────────────────────┘
```

## 🚀 Next Steps

1. **Deploy changes** to production
2. **Wait 5 minutes** for deployment
3. **Validate Twitter card** using validator
4. **Test share preview** on Twitter, LinkedIn, Discord
5. **Clear cache** if needed (Meta debugger "Scrape Again")

## 📝 Common Issues

### Issue: Image not showing
- **Solution**: Check the page OG image (`/opengraph-image` or `/portfolio/[slug]/opengraph-image`)
- **Solution**: Verify the generated image route returns a PNG
- **Solution**: Clear cache using Meta debugger

### Issue: Old metadata showing
- **Solution**: Use Meta debugger "Scrape Again"
- **Solution**: Add `?v=2` to URL to bypass cache
- **Solution**: Wait 24 hours for cache expiry

### Issue: Twitter card not validating
- **Solution**: Apply for Twitter developer access
- **Solution**: Use Meta debugger instead (validates OG tags)
- **Solution**: Test by actually sharing (private account)

## ✅ Verification Complete

Once validated:
- [x] Metadata is human-written and natural
- [x] OG image renders correctly (1200x630)
- [x] Twitter/X card displays properly
- [x] Descriptions are unique and keyword-rich
- [x] Technical implementation is correct
