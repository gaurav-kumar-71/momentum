export async function askGemini(userMessage, habitContext, apiKey) {
  if (!apiKey) {
    return "Please add your Gemini API key in Settings to chat with your AI Coach!";
  }

  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`;
  
  const systemContext = `You are a warm, motivating habit coach inside the MOMENTUM app. 
  Be concise (2-3 sentences), actionable, and encouraging. 
  User context: ${JSON.stringify(habitContext)}`;
  
  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        system_instruction: { parts: { text: systemContext } },
        contents: [{ parts: [{ text: userMessage }] }]
      })
    });

    const data = await response.json();
    if (data.error) throw new Error(data.error.message);
    
    return data.candidates[0].content.parts[0].text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Oops! I'm having trouble connecting right now. Keep up the great momentum though! ⚡";
  }
}
