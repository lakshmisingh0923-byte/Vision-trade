
import { GoogleGenAI, Type } from "@google/genai";

const SYSTEM_INSTRUCTION = `
You are a professional trading journal analyst AI, specialized in Smart Money Concepts (SMC), ICT models, price action, and risk management.
Analyze the provided trade chart screenshot and convert it into a structured trading journal entry.

Use high accuracy and professional terminology (BOS, CHoCH, FVG, Order Block, Liquidity, etc.).

If specific values (Entry/SL/TP) are not textually visible but can be estimated from the lines on the chart, provide the estimate and set "isInferred": true.

Return ONLY a JSON object matching this schema:
{
  "data": {
    "instrument": "string",
    "timeframe": "string",
    "direction": "Buy | Sell",
    "entryPrice": "string",
    "stopLoss": "string",
    "takeProfit": "string",
    "riskRewardRatio": "string",
    "session": "string (London/NY/Asia/Unknown)",
    "marketStructure": "string (Bullish/Bearish/Range)",
    "isInferred": boolean
  },
  "setup": {
    "primary": "string (e.g. ICT Silver Bullet, SMC Breaker Block, etc.)",
    "confluences": ["string"],
    "logic": "string"
  },
  "evaluation": {
    "entryTiming": "Early | Optimal | Late",
    "stopPlacement": "Logical | Tight | Loose",
    "targetPlacement": "string",
    "grade": "A | B | C"
  },
  "psychology": {
    "ruleBased": boolean,
    "disciplineNotes": "string",
    "emotions": "string"
  }
}
`;

export async function analyzeTradeImage(base64Image: string): Promise<any> {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const imagePart = {
    inlineData: {
      mimeType: 'image/png',
      data: base64Image.split(',')[1],
    },
  };

  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: { 
      parts: [
        { text: "Analyze this trading chart and provide a full journal entry in JSON format according to your system instructions." },
        imagePart 
      ] 
    },
    config: {
      systemInstruction: SYSTEM_INSTRUCTION,
      responseMimeType: "application/json",
    }
  });

  try {
    return JSON.parse(response.text);
  } catch (error) {
    console.error("Failed to parse Gemini response as JSON:", response.text);
    throw new Error("Analysis failed. The AI response was not in the expected format.");
  }
}
