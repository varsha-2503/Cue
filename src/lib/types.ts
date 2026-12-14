export type Kind = "song" | "film";

export interface GenInput {
  topic: string;
  kind: Kind;
  vibe: string;
}

export interface Angle {
  name: string;
  hook: string;
}

export interface TitleItem {
  text: string;
  angle: string;
}

export interface HashtagSet {
  broad: string[];
  niche: string[];
  specific: string[];
  branded: string[];
}

export interface Draft {
  titles: TitleItem[];
  description: string;
  hashtags: HashtagSet;
}

export interface GenOutput extends Draft {
  source: "ai" | "fallback";
  angles?: Angle[];
}
