
import { GoogleGenAI, Type } from "@google/genai";
import { SongParameters, GeneratedSong } from "../types";

const API_KEY = process.env.API_KEY || "";

export const generateDevotionalSong = async (params: SongParameters): Promise<GeneratedSong> => {
  const ai = new GoogleGenAI({ apiKey: API_KEY });
  
  const prompt = `Act as a world-class sacred music producer. Create a complete devotional song concept based on these 20+ parameters:
    
    1. Lyrical Topic/Inspiration: ${params.lyrical_topic}
    2. Deity: ${params.deity}
    3. Language: ${params.language}
    4. Music Genre: ${params.music_genre}
    5. Mood: ${params.mood_atmosphere}
    6. Tempo: ${params.tempo_bpm}
    7. Vocal Gender/Type: ${params.vocal_gender}
    8. Vocal Texture: ${params.vocal_texture}
    9. Lead Instruments: ${params.primary_instruments.join(", ")}
    10. Percussion Type: ${params.percussion_type}
    11. SFX/Ambience: ${params.sfx_ambience}
    12. Repeating Hook (Mantra): ${params.repeating_hook}
    13. Song Structure: ${params.song_structure}
    14. Lyrical Theme Focus: ${params.lyrical_theme_focus}
    15. Time Context (Raga): ${params.time_of_day}
    16. Artist Vibe Inspiration: ${params.artist_vibe}
    17. Energy Level: ${params.energy_level}/10
    18. Instrumental Intro Style: ${params.instrumental_intro}
    19. Chorus/Crowd Density: ${params.chorus_density}
    20. Mixing Style: ${params.mixing_style}
    21. Ending Style: ${params.ending_style}
    22. Special Instructions: ${params.special_instructions}

    Provide a highly creative title, full lyrics in sections, and professional-grade production notes.`;

  const response = await ai.models.generateContent({
    model: "gemini-3-pro-preview", // Upgraded for complex multi-parameter reasoning
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING },
          lyrics: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                section: { type: Type.STRING },
                content: { type: Type.STRING }
              },
              required: ["section", "content"]
            }
          },
          audio_concept: {
            type: Type.OBJECT,
            properties: {
              production_notes: { type: Type.STRING },
              instrumentation_detail: { type: Type.STRING },
              vocal_delivery_guide: { type: Type.STRING }
            },
            required: ["production_notes", "instrumentation_detail", "vocal_delivery_guide"]
          },
          visual_prompt: { type: Type.STRING }
        },
        required: ["title", "lyrics", "audio_concept", "visual_prompt"]
      }
    }
  });

  const result = JSON.parse(response.text || "{}");
  return result as GeneratedSong;
};
