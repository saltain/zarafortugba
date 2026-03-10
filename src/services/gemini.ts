export const GEMINI_API_KEY = "AIzaSyAaC_zLnQaYtSz0mbcA2w4b3KXxGeXq70Q"; // Ensure this matches the correct key
export const GEMINI_GENERATE_URL = "https://generativelanguage.googleapis.com/v1beta/models/imagen-4.0-generate-001:predict";

export interface GenerateImageResponse {
  predictions?: Array<{
    bytesBase64Encoded: string;
    mimeType: string;
  }>;
  error?: {
    message: string;
    code: number;
    status: string;
  };
}

export async function generateImageFromPrompt(prompt: string): Promise<string> {
  const body = {
    instances: [
      { prompt: prompt }
    ],
    parameters: {
      sampleCount: 1,
      aspectRatio: "1:1" // Standard square, can be adjusted 3:4 or 16:9
    }
  };

  const response = await fetch(`${GEMINI_GENERATE_URL}?key=${GEMINI_API_KEY}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(body)
  });

  const data = await response.json() as GenerateImageResponse;

  if (!response.ok || data.error) {
    throw new Error(data.error?.message || "Gemini görsel oluşturamadı.");
  }

  if (data.predictions && data.predictions.length > 0) {
    return data.predictions[0].bytesBase64Encoded;
  }

  throw new Error("Gemini geçerli bir sonuç döndürmedi.");
}

export async function generateVTONImage(prompt: string, userImageBase64: string, garmentImageBase64: string): Promise<string> {
  // Use Nano Banana Pro - confirmed supports IMAGE output via responseModalities
  const MODEL_URL = `https://generativelanguage.googleapis.com/v1beta/models/nano-banana-pro-preview:generateContent?key=${GEMINI_API_KEY}`;

  const vtonPrompt = `You are a professional virtual try-on AI system. 
The first image is the PERSON (user photo). 
The second image is the TARGET GARMENT or ITEM to try on.
User instruction: "${prompt}"

Generate a photorealistic image showing the person from the first photo wearing or using the garment/item from the second photo. 
Keep the person's face, hair, skin tone and body shape exactly the same. Only replace or add the clothing/accessory item. 
The lighting, background and pose should match the original photo.`;

  const body = {
    contents: [{
      parts: [
        { text: vtonPrompt },
        {
          inlineData: {
            mimeType: "image/jpeg",
            data: userImageBase64
          }
        },
        {
          inlineData: {
            mimeType: "image/jpeg",
            data: garmentImageBase64
          }
        }
      ]
    }],
    generationConfig: {
      responseModalities: ["IMAGE"],
      temperature: 0.2
    }
  };

  const response = await fetch(MODEL_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(body)
  });

  const data = await response.json();

  if (!response.ok || data.error) {
    throw new Error(data.error?.message || "Gemini görsel oluşturamadı.");
  }

  // Extract the image from Nano Banana's response
  const candidates = data.candidates || [];
  if (candidates.length > 0) {
    const parts = candidates[0]?.content?.parts || [];
    for (const part of parts) {
      if (part.inlineData?.data) {
        return part.inlineData.data; // Base64 encoded image
      }
    }
  }

  throw new Error("Nano Banana görsel döndürmedi. Lütfen tekrar deneyin.");
}
