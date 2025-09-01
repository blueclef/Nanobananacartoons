import { GoogleGenAI, Type, Modality } from "@google/genai";
import type { AnalysisResult } from '../types';

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const jsonOutputStructure = `
{
    "summary": "A brief, neutral summary of the news article in English.",
    "sentiment": "The overall sentiment of the article (e.g., Critical, Supportive, Neutral, Satirical).",
    "satiricalAngle": "A potential satirical interpretation or conflict within the news that can be turned into a cartoon.",
    "imagePrompt": "A vivid and clear English prompt for an image generation AI, describing a classic political cartoon. The prompt should use strong, clear symbolism, exaggeration, and labels to convey its message effectively, while remaining safe-for-work and avoiding direct depiction of real people.",
    "suggestedFilename": "A short, descriptive filename for the cartoon image based on the article's main keywords. Use kebab-case (e.g., 'political-scandal-new-policy'). Do not include the file extension."
}
`;

export const analyzeAndGeneratePrompt = async (koreanArticleOrUrl: string): Promise<AnalysisResult> => {
    const prompt = `
    You are an expert political satirist and analyst. Your task is to analyze the following Korean content (which could be raw text or a URL) and prepare it for artistic interpretation as a political cartoon.

    Follow these steps precisely:
    1.  Determine if the input is a URL or raw text. If it is a URL, use your search tool to access and understand its content (e.g., a news article, a YouTube video transcript/summary).
    2.  If the original content is in Korean, translate the necessary parts into English for your analysis.
    3.  Summarize the key themes, figures, and events.
    4.  Analyze the sentiment and tone to find a satirical angle.
    5.  **Generate a Political Cartoon Image Prompt:** Create a vivid, clear, and concise English prompt (30-60 words) for an image generation AI. The prompt must describe a classic political cartoon scene that is easy to understand.
        *   **BE SPECIFIC WITH SYMBOLISM:** Do not be abstract. Create a concrete scene with clear symbolic actors and actions. For example, instead of 'economic disparity', describe 'a giant, lavishly dressed figure feasting at a table, while a tiny, ragged figure gets only the crumbs falling off the edge'.
        *   **USE HYPERBOLE & EXAGGERATION:** Exaggerate sizes, expressions, and situations to make the satirical point. A small problem could be a giant monster; a complex policy could be a ridiculously complex Rube Goldberg machine.
        *   **INCLUDE LABELS:** Instruct the image generator to use clear labels on objects or characters to clarify their meaning (e.g., a briefcase labeled 'Public Funds', a leaking boat labeled 'The Economy'). This makes the message immediately understandable.
        *   **FOCUS ON THE CORE MESSAGE:** The entire scene should be focused on conveying the single, core satirical angle you identified.
        *   **SAFETY FIRST:** While being specific, continue to avoid depicting real, named individuals or graphic violence. The satire must come from clever composition and symbolism, not direct attacks.
    6.  Create a short, descriptive filename in kebab-case based on the content's main keywords.

    Input:
    ---
    ${koreanArticleOrUrl}
    ---

    Provide the output STRICTLY in the following JSON format. Do not add any other text or formatting around the JSON object.
    The JSON structure MUST be:
    ${jsonOutputStructure}
    `;

    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: {
                tools: [{googleSearch: {}}],
            },
        });
        
        const rawResponse = response.text.trim();
        let jsonString = '';

        // The model might wrap the JSON in markdown backticks.
        // Try to extract from a ```json block first.
        const jsonBlockMatch = rawResponse.match(/```json\s*([\s\S]*?)\s*```/);
        if (jsonBlockMatch && jsonBlockMatch[1]) {
            jsonString = jsonBlockMatch[1];
        } else {
            // Fallback for cases where it's not in a markdown block,
            // or the block is not labeled. Just find the first and last brace.
            const firstBrace = rawResponse.indexOf('{');
            const lastBrace = rawResponse.lastIndexOf('}');
            
            if (firstBrace !== -1 && lastBrace > firstBrace) {
                jsonString = rawResponse.substring(firstBrace, lastBrace + 1);
            }
        }
        
        if (!jsonString) {
            console.error("No valid JSON object found in response:", rawResponse);
            throw new Error("The AI model returned a response in an invalid format.");
        }
        
        let parsedResult;
        try {
            parsedResult = JSON.parse(jsonString);
        } catch (parseError) {
            console.error("Failed to parse extracted JSON response:", jsonString);
            console.error("Original raw response was:", rawResponse);
            throw new Error("The AI model returned a response in an invalid format.");
        }
        
        // Basic validation to ensure the result matches the AnalysisResult type
        if (
            typeof parsedResult.summary === 'string' &&
            typeof parsedResult.sentiment === 'string' &&
            typeof parsedResult.satiricalAngle === 'string' &&
            typeof parsedResult.imagePrompt === 'string' &&
            typeof parsedResult.suggestedFilename === 'string'
        ) {
            return parsedResult as AnalysisResult;
        } else {
            console.error("Malformed JSON data received:", parsedResult);
            throw new Error("Received malformed JSON data from the analysis API.");
        }

    } catch (error) {
        console.error("Error in analyzeAndGeneratePrompt:", error);
        if (error instanceof Error && error.message.includes("invalid format")) {
            throw error;
        }
        throw new Error("Failed to analyze the content. The AI model or the provided URL may be experiencing issues.");
    }
};


export const generateCartoonImage = async (prompt: string, stylePrompt: string, tonePrompt: string): Promise<string> => {
    const fullPrompt = `${stylePrompt}, depicting the following scene: "${prompt}". ${tonePrompt}. The background is a clean, neutral, light gray.`;

    try {
        const response = await ai.models.generateImages({
            model: 'imagen-4.0-generate-001',
            prompt: fullPrompt,
            config: {
              numberOfImages: 1,
              outputMimeType: 'image/png',
              aspectRatio: '1:1',
            },
        });

        if (response.generatedImages && response.generatedImages.length > 0) {
            const base64ImageBytes: string = response.generatedImages[0].image.imageBytes;
            return `data:image/png;base64,${base64ImageBytes}`;
        } else {
            throw new Error("No image was generated by the model.");
        }

    } catch (error) {
        console.error("Error in generateCartoonImage:", error);
        throw new Error("Failed to generate the cartoon. The image generation model might be unavailable.");
    }
};

const parseDataUrl = (dataUrl: string) => {
    const match = dataUrl.match(/^data:(image\/\w+);base64,(.+)$/);
    if (!match) throw new Error("Invalid data URL");
    return { mimeType: match[1], data: match[2] };
};

export const editCartoonImage = async (
    baseImage: string,
    prompt: string,
    compositeImage?: string
): Promise<string> => {
    try {
        const parts: any[] = [];
        
        const baseImageData = parseDataUrl(baseImage);
        parts.push({
            inlineData: {
                mimeType: baseImageData.mimeType,
                data: baseImageData.data,
            },
        });
        
        const fullEditPrompt = `You are an image editor. Your sole task is to edit the provided image based on the user's instruction. You must ONLY output the edited image. Do not output any text, conversation, or confirmation. Here is the instruction: "${prompt}"`;
        parts.push({ text: fullEditPrompt });

        if (compositeImage) {
            const compositeImageData = parseDataUrl(compositeImage);
            parts.push({
                inlineData: {
                    mimeType: compositeImageData.mimeType,
                    data: compositeImageData.data,
                },
            });
        }

        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash-image-preview',
            contents: { parts },
            config: {
                responseModalities: [Modality.IMAGE, Modality.TEXT],
            },
        });

        const imagePart = response.candidates?.[0]?.content?.parts?.find(part => part.inlineData);

        if (imagePart && imagePart.inlineData) {
            const { mimeType, data } = imagePart.inlineData;
            return `data:${mimeType};base64,${data}`;
        } else {
            const textResponse = response.text?.trim();
            const errorMessage = textResponse ? ` The model responded with: "${textResponse}"` : "";
            throw new Error(`The editing model did not return an image.${errorMessage}`);
        }
    } catch (error) {
        console.error("Error in editCartoonImage:", error);
        throw new Error(`Failed to edit the image. ${error instanceof Error ? error.message : ''}`);
    }
};