import { type Binding } from "../../schemas/sparql";

export const SEARCH_ARTIST_ROWS: Record<string, Record<string, Binding>[]> = {
  van: [
    {
      item: { type: "uri", value: "http://www.wikidata.org/entity/Q5582" },
      itemLabel: { type: "literal", value: "Vincent van Gogh" },
      birth: { type: "literal", value: "1853-03-30T00:00:00Z" },
      death: { type: "literal", value: "1890-07-29T00:00:00Z" },
      occupations: { type: "literal", value: "painter" },
      portrait: {
        type: "uri",
        value: "https://picsum.photos/seed/101/120/120",
      },
    },
    {
      item: { type: "uri", value: "http://www.wikidata.org/entity/Q150679" },
      itemLabel: { type: "literal", value: "Anthony van Dyck" },
      birth: { type: "literal", value: "1599-03-22T00:00:00Z" },
      death: { type: "literal", value: "1641-12-09T00:00:00Z" },
      occupations: { type: "literal", value: "painter" },
      portrait: {
        type: "uri",
        value: "https://picsum.photos/seed/102/120/120",
      },
    },
    // No portrait: tests the initial-letter fallback.
    {
      item: { type: "uri", value: "http://www.wikidata.org/entity/Q102272" },
      itemLabel: { type: "literal", value: "Jan van Eyck" },
      birth: { type: "literal", value: "1390-01-01T00:00:00Z" },
      death: { type: "literal", value: "1441-07-09T00:00:00Z" },
      occupations: { type: "literal", value: "painter" },
    },
  ],
  // Empty-result query.
  qwerty: [],
};
