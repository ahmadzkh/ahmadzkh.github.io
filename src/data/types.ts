export type Lang = "en" | "id";

export interface LocalizedText {
  readonly en: string;
  readonly id: string;
}

export interface LocalizedList {
  readonly en: readonly string[];
  readonly id: readonly string[];
}
