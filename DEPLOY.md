# Quick Deployment Checklist

## ✅ Pre-Deployment

- [ ] Get Anthropic API key from https://console.anthropic.com/
- [ ] Install Vercel CLI: `npm install -g vercel`

## 🚀 Deploy Steps

1. **Navigate to project folder:**
   ```bash
   cd tagline-verifier
   ```

2. **Deploy:**
   ```bash
   vercel
   ```
   - Answer prompts (see README for details)

3. **Add API Key:**
   ```bash
   vercel env add ANTHROPIC_API_KEY
   ```
   - Paste your API key
   - Select all environments (Production, Preview, Development)

4. **Deploy to production:**
   ```bash
   vercel --prod
   ```

5. **Done!** 
   - Copy your production URL
   - Test it in your browser
   - Add to your Cargo portfolio

## 📝 Adding to Cargo

### Option 1: Direct Link
Just link to your Vercel URL from anywhere in your portfolio

### Option 2: Embed
Add a custom HTML block in Cargo:
```html
<iframe 
  src="https://your-app-name.vercel.app" 
  width="100%" 
  height="800px" 
  frameborder="0"
  style="border-radius: 8px;"
></iframe>
```

## 🧪 Test It

Try searching for known taglines:
- "Just Do It" (Nike - should find conflicts)
- "Think Different" (Apple - should find conflicts)
- "The Ultimate Driving Machine" (BMW - should find conflicts)
- Something unique you make up (should come back clear)

## 💡 Tips

- Keep your API key secret (never commit it to git)
- The `.env.example` file shows the format but doesn't contain the real key
- You can update environment variables anytime in Vercel dashboard
- To redeploy after changes: just run `vercel --prod` again
