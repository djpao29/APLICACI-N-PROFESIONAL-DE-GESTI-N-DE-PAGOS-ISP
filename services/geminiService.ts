
import { GoogleGenAI, Type } from "@google/genai";
import { DashboardStats, Client } from "../types";

export const getBusinessInsights = async (stats: DashboardStats, clients: Client[]) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const prompt = `
    Based on the following ISP dashboard statistics:
    - Total Revenue: $${stats.totalRevenue}
    - Growth: ${stats.revenueGrowth}%
    - Clients: ${stats.totalClients}
    - Pending: $${stats.pendingAmount}
    - Debtors: ${stats.debtorCount}
    
    Provide a very short (2 sentence) professional executive summary and one actionable advice for the administrator.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        thinkingConfig: { thinkingBudget: 0 }
      }
    });
    return response.text || "Summary unavailable.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Consigue un resumen del rendimiento financiero contactando al soporte.";
  }
};
