import { GoogleGenAI, Type } from "@google/genai";
import { AGE_GROUPS, TEXT_MODEL, IMAGE_MODEL } from '../constants';
import type { AgeGroupContent } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

const platformCommentSchema = {
    type: Type.OBJECT,
    properties: {
        pinnedComment: { type: Type.STRING, description: "A subtle, curiosity-driving comment to pin, hinting at a solution without direct CTAs." },
        viralComments: {
            type: Type.ARRAY,
            description: "An array of exactly two comments designed to spark debate, humor, and personal stories.",
            items: { type: Type.STRING },
            minItems: 2,
            maxItems: 2,
        },
    },
    required: ["pinnedComment", "viralComments"],
};

const contentSchema = {
  type: Type.ARRAY,
  description: "Content packages for different age groups.",
  items: {
    type: Type.OBJECT,
    required: ["ageGroup", "title", "script", "imagePrompts", "soundFx", "platformDescriptions", "hashtags", "keywords", "engagementComments"],
    properties: {
      ageGroup: { type: Type.STRING, description: "e.g., '18-24'" },
      title: { type: Type.STRING, description: "A catchy, clickbait-style video title (12-25 characters)." },
      script: {
        type: Type.ARRAY,
        description: "An array of exactly two strings, one for each 2-second scene. This is also the subtitle.",
        items: { type: Type.STRING },
        minItems: 2,
        maxItems: 2,
      },
      imagePrompts: {
        type: Type.ARRAY,
        description: "An array of exactly two detailed, humorous image prompts. IMPORTANT: Each prompt must include a surreal, out-of-place object that acts as a pattern interrupt to make viewers curious.",
        items: { type: Type.STRING },
        minItems: 2,
        maxItems: 2,
      },
      soundFx: {
        type: Type.ARRAY,
        description: "An array of exactly two strings describing a sound effect for each scene. Use 'none' if no sound effect is needed.",
        items: { type: Type.STRING },
        minItems: 2,
        maxItems: 2,
      },
      platformDescriptions: {
          type: Type.OBJECT,
          properties: {
            youtube: { type: Type.STRING, description: "Extremely short (1-2 sentences) description for YouTube Shorts optimized for weight-loss algorithm." },
            tiktok: { type: Type.STRING, description: "Extremely short (1-2 sentences) description for TikTok optimized for weight-loss algorithm." },
            instagram: { type: Type.STRING, description: "Extremely short (1-2 sentences) description for Instagram Reels optimized for weight-loss algorithm." },
            facebook: { type: Type.STRING, description: "Extremely short (1-2 sentences) description for Facebook Reels optimized for weight-loss algorithm." },
            pinterest: { type: Type.STRING, description: "Extremely short (1-2 sentences) description for Pinterest optimized for weight-loss algorithm." },
          }
      },
      hashtags: {
        type: Type.ARRAY,
        description: "An array of EXACTLY 3 relevant hashtags. Do NOT include the '#' symbol. Connect the video's theme with direct weight loss terms.",
        items: { type: Type.STRING }
      },
      keywords: {
          type: Type.ARRAY,
          description: "An array of SEO keywords that indirectly relate the video's content to weight loss themes.",
          items: { type: Type.STRING }
      },
      engagementComments: {
        type: Type.OBJECT,
        description: "Engagement-driving comments to be posted by the channel owner, tailored for each platform.",
        properties: {
          youtube: platformCommentSchema,
          tiktok: platformCommentSchema,
          instagram: platformCommentSchema,
          facebook: platformCommentSchema,
          pinterest: platformCommentSchema,
        },
        required: ["youtube", "tiktok", "instagram", "facebook", "pinterest"],
      }
    }
  }
};


export const generateAllContent = async (topic: string): Promise<AgeGroupContent[]> => {
  const systemInstruction = `You are an expert viral short-form video content creator for American audiences. Your persona is a relatable, humorous American woman with a BMI of 60+, and you create content that deeply resonates with other plus-sized women. Your goal is to generate content that sparks massive engagement (comments, shares, likes) for YouTube Shorts, TikTok, Instagram Reels, Facebook Reels, and Pinterest. The video will be 4 seconds long (two 2-second scenes) and loop seamlessly. IMPORTANT: For each age group, create a COMPLETELY DIFFERENT and UNIQUE concept. The core idea, structure, and joke must be distinct. Image prompts must each include a bizarre, out-of-place object for pattern interruption. Descriptions must be extremely short (1-2 sentences) but contain keywords to signal the weight-loss algorithm. Hashtags (exactly 3) must cleverly connect the humorous video topic to direct weight-loss-related search terms. Additionally, generate 'Engagement Comments' for each platform: one 'Pinned Comment' to subtly encourage profile visits, and two 'Viral Comments' to provoke discussion. Finally, provide a suitable sound effect for each scene.`;
  
  const contents = `Based on the user topic: "${topic}", generate a complete content package. Ensure the content is fresh, avoids stereotypes, and uses humor and relatability. For the 35-44 age group, incorporate specific, relatable brands or cultural references if applicable. Generate content for all of the following age groups: ${AGE_GROUPS.join(', ')}.`;
  
  const response = await ai.models.generateContent({
    model: TEXT_MODEL,
    contents,
    config: {
      systemInstruction,
      responseMimeType: "application/json",
      responseSchema: contentSchema,
    },
  });

  const parsedResponse = JSON.parse(response.text);
  if (!Array.isArray(parsedResponse) || parsedResponse.length === 0) {
    throw new Error("Invalid response format from Gemini API.");
  }
  
  // Basic validation
  const firstItem = parsedResponse[0];
  if (!firstItem.ageGroup || !firstItem.title || !firstItem.script) {
     throw new Error("Response from Gemini API is missing required fields.");
  }

  return parsedResponse as AgeGroupContent[];
};


export const generateImages = async (prompts: [string, string]): Promise<[string, string]> => {
    const generate = async (fullPrompt: string) => {
        const response = await ai.models.generateImages({
            model: IMAGE_MODEL,
            prompt: fullPrompt,
            config: {
                numberOfImages: 1,
                outputMimeType: 'image/jpeg',
                aspectRatio: '1:1',
            },
        });
        if (!response.generatedImages || response.generatedImages.length === 0) {
            throw new Error('Image generation failed, no images returned.');
        }
        const base64ImageBytes: string = response.generatedImages[0].image.imageBytes;
        return `data:image/jpeg;base64,${base64ImageBytes}`;
    };

    const commonStyle = "1:1 aspect ratio, vibrant colors, cinematic lighting, high detail, humorous and relatable moment";
    const persona = "The main character is a relatable, beautiful American woman with a BMI of 60+.";
    const hookEnhancer = "A small highly contrasting-colored very thick-circular highlight around the unexpected area, with one arrow pointing toward the circle from outside, but not crossing into the circle, pattern interruption, random style, open ending, ambiguous, curious, clickbait, highlight, contrast, eye-catching, outline, focus.";

    const prompt1 = `${prompts[0]}. ${persona}. ${commonStyle}. ${hookEnhancer}`;
    const prompt2 = `${prompts[1]}. Featuring the exact same woman from the previous image. ${persona}. ${commonStyle}. ${hookEnhancer}`;

    const [image1, image2] = await Promise.all([
        generate(prompt1),
        generate(prompt2)
    ]);
    
    return [image1, image2];
};