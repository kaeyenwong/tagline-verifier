# Tagline Verifier

A comprehensive tagline verification tool that searches across trademark databases, advertising archives, and marketing repositories to help you determine if a brand tagline has been used before.

## Features

- **Deep Search**: Goes beyond simple web searches to check:
  - USPTO Trademark Database
  - European Trademark Office (EUIPO)
  - Advertising Archives (Ads of the World, Advertolog)
  - Marketing Publications (AdAge, AdWeek, Campaign)
  - Award Show Archives (Cannes Lions, D&AD, One Show, Clios)
  - Historical Advertising Collections
  - Patent and Trademark Legal Databases

- **Smart Analysis**: AI-powered verification with:
  - Risk level assessment
  - Similar tagline detection
  - Confidence scoring
  - Actionable recommendations

- **Modern Interface**: Clean, responsive design with real-time results

## Deployment to Vercel

### Step 1: Get Your Anthropic API Key

1. Go to https://console.anthropic.com/
2. Sign in or create an account
3. Navigate to API Keys
4. Create a new API key and copy it

### Step 2: Deploy to Vercel

1. Install Vercel CLI (if you haven't already):
   ```bash
   npm install -g vercel
   ```

2. Navigate to the project directory:
   ```bash
   cd tagline-verifier
   ```

3. Deploy:
   ```bash
   vercel
   ```

4. Follow the prompts:
   - Set up and deploy? **Y**
   - Which scope? (Select your account)
   - Link to existing project? **N**
   - What's your project's name? **tagline-verifier** (or your preferred name)
   - In which directory is your code located? **./** (just press Enter)
   - Want to override the settings? **N**

5. Add your environment variable:
   ```bash
   vercel env add ANTHROPIC_API_KEY
   ```
   - When prompted, paste your Anthropic API key
   - Select **Production**, **Preview**, and **Development** (use space to select all)

6. Deploy to production:
   ```bash
   vercel --prod
   ```

### Step 3: Add to Your Cargo Portfolio

Once deployed, you'll get a URL like `https://tagline-verifier.vercel.app`

**Option A: Direct Link**
- Simply link to your deployed URL from your portfolio

**Option B: Embed with iframe**
- In Cargo, add a custom HTML block with:
  ```html
  <iframe 
    src="https://your-vercel-url.vercel.app" 
    width="100%" 
    height="800px" 
    frameborder="0"
    style="border-radius: 8px;"
  ></iframe>
  ```

## Local Development

1. Install dependencies:
   ```bash
   npm install
   ```

2. Create a `.env.local` file:
   ```bash
   cp .env.example .env.local
   ```

3. Add your Anthropic API key to `.env.local`:
   ```
   ANTHROPIC_API_KEY=your_actual_api_key_here
   ```

4. Run the development server:
   ```bash
   npm run dev
   ```

5. Open http://localhost:3000 in your browser

## How It Works

1. User enters a tagline
2. The tool uses Claude (via Anthropic API) to conduct 8-10+ targeted searches across:
   - Trademark databases
   - Advertising archives
   - Marketing publications
   - Award show records
3. Results are analyzed for:
   - Exact matches
   - Similar taglines
   - Risk levels
4. A comprehensive report is generated with actionable recommendations

## Tech Stack

- Next.js (React framework)
- Tailwind CSS (styling)
- Lucide React (icons)
- Anthropic Claude API (AI-powered search and analysis)

## Notes

- This tool is for preliminary research only
- Always consult with legal counsel for official trademark clearance
- Search results depend on publicly available information

## Support

For issues or questions, contact Kae Yen Wong at kaeyenwong.com
