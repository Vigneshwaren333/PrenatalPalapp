// Configuration file for API keys
// This file reads from environment variables at build time
// For production, use proper secret management

const GROQ_API_KEY = process.env.EXPO_PUBLIC_GROQ_API_KEY || '';

export const config = {
  groq: {
    apiKey: GROQ_API_KEY,
    model: 'llama-3.3-70b-versatile', // Updated model (mixtral-8x7b-32768 was decommissioned)
    apiUrl: 'https://api.groq.com/openai/v1/chat/completions',
  },
};

if (!GROQ_API_KEY) {
  console.warn('[Config] Warning: EXPO_PUBLIC_GROQ_API_KEY is not set');
}
