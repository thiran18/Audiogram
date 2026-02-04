/*
import { GoogleGenAI, Type } from "@google/genai";
import { AudiogramData } from "../types";

export const analyzeAudiogram = async (data: AudiogramData): Promise<string> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const rightResults = data.results.filter(r => r.ear === 'right').map(r => `${r.frequency}Hz: ${r.decibel}dB (${r.masking})`).join(', ');
  const leftResults = data.results.filter(r => r.ear === 'left').map(r => `${r.frequency}Hz: ${r.decibel}dB (${r.masking})`).join(', ');

  const prompt = `
    Analyze these Bilateral Pure Tone Audiometry results for ${data.patientName}.
    
    RIGHT EAR DATA: ${rightResults || 'No data recorded'}
    LEFT EAR DATA: ${leftResults || 'No data recorded'}
    
    Interpret the degree of hearing loss for EACH ear independently (Normal, Mild, Moderate, Severe, or Profound) based on standard clinical criteria.
    
    Special considerations:
    1. Compare the two ears (Symmetry/Asymmetry).
    2. Note any significant differences between masked and unmasked thresholds if provided.
    3. Identify specific slope patterns (e.g., Sloping, Rising, Flat, or Notched).
    
    Provide a professional summary suitable for a clinical screening report. Use Markdown formatting.
    Keep the tone professional and concise. Avoid diagnostic claims; phrase as findings and recommended referrals.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-latest',
      contents: prompt,
      config: {
        temperature: 0.7,
        topP: 0.8,
        topK: 40,
      }
    });
    
    return response.text || "Analysis could not be generated at this time.";
  } catch (error) {
    console.error("Gemini analysis error:", error);
    return "Error: Failed to connect to AI analyzer. Please interpret bilateral thresholds manually.";
  }
};
*/
import { GoogleGenAI } from "@google/genai";
import { AudiogramData } from "../types";

// ✅ Get API key from Vite environment
const apiKey = import.meta.env.VITE_GEMINI_API_KEY;

if (!apiKey) {
  throw new Error("❌ Gemini API key missing. Check your .env file");
}

// ✅ Create Gemini client
const ai = new GoogleGenAI({ apiKey });

export const analyzeAudiogram = async (
  data: AudiogramData
): Promise<string> => {

  // Prepare audiogram results
  const rightResults = data.results
    .filter(r => r.ear === "right")
    .map(
      r => `${r.frequency}Hz: ${r.decibel}dB (${r.masking ?? "no masking"})`
    )
    .join(", ");

  const leftResults = data.results
    .filter(r => r.ear === "left")
    .map(
      r => `${r.frequency}Hz: ${r.decibel}dB (${r.masking ?? "no masking"})`
    )
    .join(", ");

  // Gemini prompt
  const prompt = `
Analyze the following Bilateral Pure Tone Audiometry results.

Patient Name: ${data.patientName}

RIGHT EAR DATA:
${rightResults || "No data recorded"}

LEFT EAR DATA:
${leftResults || "No data recorded"}

Instructions:
1. Interpret the degree of hearing loss for EACH ear independently
   (Normal, Mild, Moderate, Severe, Profound).
2. Comment on symmetry or asymmetry between ears.
3. Identify configuration patterns (Flat, Sloping, Rising, Notched).
4. Mention masked vs unmasked significance if applicable.
5. Provide a professional clinical screening summary.
6. Avoid diagnostic language; recommend referrals where appropriate.

Format output using Markdown.
Tone: professional, concise, clinical.
`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-latest",
      contents: prompt,
      config: {
        temperature: 0.7,
        topP: 0.8,
        topK: 40,
      },
    });

    return (
      response.text ??
      "⚠️ Analysis could not be generated at this time."
    );
  } catch (error) {
    console.error("❌ Gemini analysis error:", error);
    return "❌ Error: Failed to connect to AI analyzer. Please try again.";
  }
};
