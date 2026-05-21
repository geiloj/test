export interface WikiApiResponse {
  id: number;
  key: string;
  title: string;
  latest: { id: number; timestamp: string };
  content_model: string;
  source: string; // Das ist der Wikitext, den wir brauchen
}
