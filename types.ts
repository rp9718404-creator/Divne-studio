
export interface SongParameters {
  lyrical_topic: string; // "Topic" (inspiration/lines)
  deity: string;        // "Deity" (subject)
  language: string;
  music_genre: string;
  mood_atmosphere: string;
  tempo_bpm: string;
  vocal_gender: string;
  vocal_texture: string;
  primary_instruments: string[]; // Changed to array for multi-select
  percussion_type: string;
  sfx_ambience: string;
  repeating_hook: string;
  song_structure: string;
  lyrical_theme_focus: string;
  time_of_day: string;
  artist_vibe: string;
  energy_level: number;
  instrumental_intro: string;
  chorus_density: string;
  mixing_style: string;
  ending_style: string;
  special_instructions: string;
}

export interface GeneratedSong {
  title: string;
  lyrics: {
    section: string;
    content: string;
  }[];
  audio_concept: {
    production_notes: string;
    instrumentation_detail: string;
    vocal_delivery_guide: string;
  };
  visual_prompt: string;
}
