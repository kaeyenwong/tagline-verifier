export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { tagline } = req.body;

  if (!tagline) {
    return res.status(400).json({ error: 'Tagline is required' });
  }

  try {
    const response = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": process.env.ANTHROPIC_API_KEY,
        "anthropic-version": "2023-06-01"
      },
      body: JSON.stringify({
        model: "claude-sonnet-4-20250514",
        max_tokens: 4000,
        tools: [
          {
            type: "web_search_20250305",
            name: "web_search"
          }
        ],
        messages: [
          {
            role: "user",
            content: `You are a comprehensive tagline verification assistant. Search extensively to determine if the tagline "${tagline}" has been used before in advertising, marketing, or branding.

Your search strategy must include:

1. USPTO Trademark Database searches (site:uspto.gov OR site:tmog.uspto.gov)
2. Advertising archives (site:adsoftheworld.com OR site:advertolog.com OR site:adsarchive.com)
3. Marketing databases (site:adage.com OR site:adweek.com OR site:campaignlive.com)
4. European trademark databases (site:euipo.europa.eu)
5. WIPO Global Brand Database references
6. Marketing awards archives (Cannes Lions, D&AD, One Show, Clios)
7. Historical advertising collections (site:archive.org advertising)
8. Patent and trademark legal databases
9. Direct exact phrase searches with quotes
10. Variation searches (with/without punctuation, different word orders if applicable)

Conduct AT LEAST 8-10 different searches covering these sources. Be thorough.

Return your findings as a JSON object (no markdown formatting, no preamble) with this structure:
{
  "status": "clear" | "potential_conflict" | "conflict_found",
  "confidence": "high" | "medium" | "low",
  "summary": "brief executive summary",
  "findings": [
    {
      "source": "source name",
      "result": "description of what was found or not found",
      "url": "relevant URL if applicable",
      "risk_level": "none" | "low" | "medium" | "high"
    }
  ],
  "recommendations": "what the user should do next",
  "similar_taglines": ["list of similar taglines found, if any"]
}`
          }
        ]
      })
    });

    const data = await response.json();
    
    // Extract text from all content blocks
    const textContent = data.content
      .filter(item => item.type === "text")
      .map(item => item.text)
      .join("\n");

    // Clean and parse JSON
    const cleanedText = textContent
      .replace(/```json/g, '')
      .replace(/```/g, '')
      .trim();

    const parsedResults = JSON.parse(cleanedText);
    
    res.status(200).json(parsedResults);

  } catch (error) {
    console.error('API Error:', error);
    res.status(500).json({ 
      error: 'Failed to verify tagline',
      details: error.message 
    });
  }
}
