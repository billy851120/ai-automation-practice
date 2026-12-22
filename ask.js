const res = await fetch(
  "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.6-flash:generateContent",
  {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-goog-api-key": process.env.GEMINI_API_KEY,
    },
    body: JSON.stringify({
      contents: [{ parts: [{ text: "用一句話介紹台中南屯" }] }],
      generationConfig: { temperature: 0.3 },
    }),
  }
);

const data = await res.json();
console.log(data.candidates[0].content.parts[0].text);
console.log("用量:", data.usageMetadata);
