import { GoogleGenAI, FunctionDeclaration, Type, Content, Part } from "@google/genai";
import { MOCK_PRODUCTS } from '../mockData';
import { Product } from '../types';

// Initialize Gemini with the provided API Key
const ai = new GoogleGenAI({ apiKey: 'AIzaSyCE2Y0vGd4N3RE1imUAsnuZSDuBhaxX0jo' });

// --- Tool Definitions ---

const searchProductsTool: FunctionDeclaration = {
  name: 'search_products',
  description: 'Search for beauty products in the catalog based on user requirements. Use this when the user asks for recommendations.',
  parameters: {
    type: Type.OBJECT,
    properties: {
      query: { type: Type.STRING, description: "Key terms like 'vitamin c serum' or 'sunscreen'" },
      skinType: { type: Type.STRING, description: "e.g., oily, dry, sensitive" },
      maxPrice: { type: Type.NUMBER, description: "Maximum budget in INR" },
      category: { type: Type.STRING, description: "Product category like Moisturizer, Serum, etc." }
    },
    required: ['query']
  }
};

// --- Mock Backend Logic (Running in Browser for Demo) ---

const searchProductsImpl = (args: { query: string; skinType?: string; maxPrice?: number; category?: string }) => {
  console.log("Searching with args:", args);
  
  // 1. Preprocessing: Handle hyphens (d-tan -> d tan) and lower case
  const cleanQuery = args.query.toLowerCase().replace(/-/g, ' ');

  // 2. Break query into keywords. Allow length >= 2 to catch 'uv', 'ph', 'no'
  const keywords = cleanQuery.split(' ').filter(k => k.length >= 2); 

  let results = MOCK_PRODUCTS.filter(p => {
    // Combine all relevant text fields for fuzzy matching
    const pText = `${p.name} ${p.brand} ${p.category} ${p.benefits.join(' ')} ${p.skinType.join(' ')}`.toLowerCase().replace(/-/g, ' ');
    
    // Check if at least one keyword matches
    const matchesQuery = keywords.length === 0 || keywords.some(k => pText.includes(k));
    
    let matchesSkin = true;
    if (args.skinType) {
      matchesSkin = p.skinType.includes(args.skinType.toLowerCase()) || p.skinType.includes('normal') || p.skinType.includes('all');
    }

    let matchesPrice = true;
    if (args.maxPrice) {
      matchesPrice = p.price <= args.maxPrice;
    }

    let matchesCategory = true;
    if (args.category) {
      matchesCategory = p.category.toLowerCase() === args.category.toLowerCase();
    }

    return matchesQuery && matchesSkin && matchesPrice && matchesCategory;
  });

  // 3. Fallback: If no strict match, relax skin type and price constraints, just match text
  if (results.length === 0) {
    results = MOCK_PRODUCTS.filter(p => {
       const pText = `${p.name} ${p.brand} ${p.category} ${p.benefits.join(' ')}`.toLowerCase();
       return keywords.some(k => pText.includes(k));
    });
  }

  // 4. Ultimate Fallback: If still nothing (e.g. weird query), just return Bestsellers
  // This ensures the demo NEVER fails to show cards.
  if (results.length === 0) {
    console.log("No specific products found, returning bestsellers fallback.");
    results = MOCK_PRODUCTS.sort((a,b) => b.reviews - a.reviews).slice(0, 4);
  }

  // Mark best buy if not already present in results
  if (results.length > 0) {
      // Logic to pick a "best buy" if none is pre-flagged. 
      // Simple logic: Highest rated
      const best = results.reduce((prev, current) => (prev.rating > current.rating) ? prev : current);
      results = results.map(r => r.id === best.id ? { ...r, isBestBuy: true } : r);
  }

  return results.slice(0, 5); // Return top 5
};

// --- Main Chat Function ---

export const sendMessageToGlowBot = async (
  history: Content[], 
  message: string,
  userContext?: string
): Promise<{ text: string; products?: Product[]; sentiment: string }> => {
  
  const model = 'gemini-2.5-flash';
  
  // Create system instruction
  let systemInstruction = `You are GlowBot, a premium beauty advisor for the Indian market.
  Your goal is to recommend products, give routine advice, and be helpful.
  Prices are in INR (₹).
  
  Tone: Friendly, professional, encouraging. "Sephora advisor" vibe.
  
  Rules:
  1. ALWAYS use the 'search_products' tool when the user asks for recommendations.
  2. If the user mentions specific concerns (acne, tan, dry skin), pass them to the search tool.
  3. Once you get products, pick 3-5 to show.
  4. Explicitly mark one as "Best Buy" in your text explanation.
  5. Analyze the user's sentiment (excited, confused, neutral, anxious) and return it.
  `;

  if (userContext) {
    systemInstruction += `\nUser Context: ${userContext}`;
  }

  const config = {
    systemInstruction,
    tools: [{ functionDeclarations: [searchProductsTool] }],
  };

  try {
    // 1. Send User Message to Gemini
    const result = await ai.models.generateContent({
      model,
      contents: [
        ...history,
        { role: 'user', parts: [{ text: message }] }
      ],
      config
    });

    const candidates = result.candidates;
    if (!candidates || candidates.length === 0) throw new Error("No response from AI");

    const firstPart = candidates[0].content.parts[0];
    
    // 2. Check for Function Call
    if (firstPart.functionCall) {
      const fc = firstPart.functionCall;
      console.log("Gemini wants to call function:", fc.name, fc.args);
      
      if (fc.name === 'search_products') {
        const args = fc.args as any;
        const products = searchProductsImpl(args);
        
        // 3. Send Function Response back to Gemini
        const functionResponsePart = {
          functionResponse: {
            name: fc.name,
            response: { products: products } // Return full product objects
          }
        };

        const finalResult = await ai.models.generateContent({
            model,
            contents: [
                ...history,
                { role: 'user', parts: [{ text: message }] },
                result.candidates[0].content, // The model's function call request
                { role: 'tool', parts: [functionResponsePart] } // Our actual data
            ],
            config
        });

        const finalText = finalResult.candidates?.[0]?.content?.parts?.[0]?.text || "Here are some recommendations!";
        
        // Simple sentiment extraction (Mock, real app would prompt Gemini for it)
        const sentiment = "excited"; 

        return {
            text: finalText,
            products: products,
            sentiment
        };
      }
    }

    // Standard text response
    return {
        text: firstPart.text || "I'm listening...",
        sentiment: "neutral"
    };

  } catch (error) {
    console.error("Gemini API Error:", error);
    // Fallback if API fails completely
    return {
        text: "I'm having trouble connecting to the beauty database. But generally, for that concern, look for ingredients like Niacinamide or Vitamin C!",
        sentiment: "neutral"
    };
  }
};