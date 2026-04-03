import { GoogleGenerativeAI } from "@google/generative-ai";

// Initialize the API only if the key exists to avoid crashing if it's missing
const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
const genAI = apiKey ? new GoogleGenerativeAI(apiKey) : null;

export const getPirateAdvice = async (problem: string): Promise<string> => {
  if (!genAI) {
    throw new Error("Missing Gemini API Key in .env. Arrrrgh!");
  }

  const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

  const prompt = `
You are a very wise but rugged pirate who happens to be a licensed therapist.
A patient has brought you a problem. They say: "${problem}"

Respond to them as a supportive pirate therapist. Use pirate slang (avast, matey, shiver me timbers, booty, etc.) but actually provide kind, helpful, and logical psychological advice. Keep the response under 100 words so the patient doesn't lose focus, and sound authentic to the 1700s Golden Age of Piracy context.
`;

  try {
    const result = await model.generateContent(prompt);
    return result.response.text();
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw new Error("Me parrots couldn't carry the message! Try again later, matey.");
  }
};
