// serverless_generate_stub.js
// Use only in a backend/serverless environment.
// Never expose API keys in frontend code.

export default async function handler(req, res) {
  const { imageUrl, style } = req.body;

  const prompt = `
same person, preserve facial identity, realistic selfie,
modern ${style}, clean sides, natural texture,
same camera angle, high quality, realistic hair,
no beauty filter, no change to facial features
  `;

  const negativePrompt = `
different person, distorted face, changed ethnicity,
changed facial structure, cartoon, plastic skin,
bad anatomy, extra eyes, unrealistic hair
  `;

  const response = await fetch("https://api.replicate.com/v1/predictions", {
    method: "POST",
    headers: {
      "Authorization": `Token ${process.env.REPLICATE_API_KEY}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      version: "MODEL_VERSION_ID_HERE",
      input: {
        image: imageUrl,
        prompt,
        negative_prompt: negativePrompt
      }
    })
  });

  const data = await response.json();
  res.status(200).json(data);
}
