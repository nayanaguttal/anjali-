import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export interface RoutingResult {
  department: string;
  category: string;
  priority: 'Low' | 'Medium' | 'High' | 'Emergency';
  summary: string;
  explanation: string;
  nextSteps: string[];
  contactInfo: {
    type: string;
    value: string;
    label: string;
  }[];
}

export async function routeHelpRequest(userInput: string): Promise<RoutingResult> {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Analyze the following help request or problem reported by a citizen and route it to the appropriate local government department or service. 

User Input: "${userInput}"

Provide a structured response including:
1. The most relevant Department name.
2. A broader Category (e.g., Infrastructure, Public Safety, Social Services).
3. Priority level based on safety and impact.
4. A concise summary of the issue.
5. A detailed explanation of why it was routed this way.
6. A list of 3-5 clear, actionable next steps for the citizen.
7. Realistic generic contact types (Phone, Email, Online Portal) with labels for what they represent.
`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            department: { type: Type.STRING },
            category: { type: Type.STRING },
            priority: { 
              type: Type.STRING,
              enum: ['Low', 'Medium', 'High', 'Emergency']
            },
            summary: { type: Type.STRING },
            explanation: { type: Type.STRING },
            nextSteps: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            contactInfo: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  type: { type: Type.STRING },
                  value: { type: Type.STRING },
                  label: { type: Type.STRING }
                },
                required: ['type', 'value', 'label']
              }
            }
          },
          required: ['department', 'category', 'priority', 'summary', 'explanation', 'nextSteps', 'contactInfo']
        }
      }
    });

    if (!response.text) {
      throw new Error("Empty response from AI");
    }

    return JSON.parse(response.text.trim()) as RoutingResult;
  } catch (error) {
    console.error("Routing error:", error);
    throw error;
  }
}
