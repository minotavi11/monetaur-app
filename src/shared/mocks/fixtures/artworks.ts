import { type ArtworkListItem } from "../../schemas/artwork";
import { ArtworkListRowSchema, parseRows } from "../../schemas/sparql";
export const SAMPLE_WORK_ROWS = [
  {
    work: { type: "uri", value: "http://www.wikidata.org/entity/Q9000001" },
    title: { type: "literal", value: "Impression, Sunrise" },
    img: { type: "uri", value: "https://picsum.photos/seed/1/800/611" },
    inception: { type: "literal", value: "1872-01-01T00:00:00Z" },
    artistId: { type: "uri", value: "http://www.wikidata.org/entity/Q296" },
    artist: { type: "literal", value: "Claude Monet" },
  },
  {
    work: { type: "uri", value: "http://www.wikidata.org/entity/Q9000002" },
    title: {
      type: "literal",
      value: "Woman with a Parasol – Madame Monet and Her Son",
    },
    img: { type: "uri", value: "https://picsum.photos/seed/2/800/988" },
    inception: { type: "literal", value: "1875-01-01T00:00:00Z" },
    artistId: { type: "uri", value: "http://www.wikidata.org/entity/Q296" },
    artist: { type: "literal", value: "Claude Monet" },
  },
  {
    work: { type: "uri", value: "http://www.wikidata.org/entity/Q9000003" },
    title: { type: "literal", value: "Water Lilies" },
    img: { type: "uri", value: "https://picsum.photos/seed/3/800/755" },
    inception: { type: "literal", value: "1906-01-01T00:00:00Z" },
    artistId: { type: "uri", value: "http://www.wikidata.org/entity/Q296" },
    artist: { type: "literal", value: "Claude Monet" },
  },
  {
    work: { type: "uri", value: "http://www.wikidata.org/entity/Q9000004" },
    title: { type: "literal", value: "The Magpie" },
    img: { type: "uri", value: "https://picsum.photos/seed/4/800/548" },
    inception: { type: "literal", value: "1869-01-01T00:00:00Z" },
    artistId: { type: "uri", value: "http://www.wikidata.org/entity/Q296" },
    artist: { type: "literal", value: "Claude Monet" },
  },
  {
    work: { type: "uri", value: "http://www.wikidata.org/entity/Q9000005" },
    title: { type: "literal", value: "The Starry Night" },
    img: { type: "uri", value: "https://picsum.photos/seed/5/800/640" },
    inception: { type: "literal", value: "1889-01-01T00:00:00Z" },
    artistId: { type: "uri", value: "http://www.wikidata.org/entity/Q5582" },
    artist: { type: "literal", value: "Vincent van Gogh" },
  },
  {
    work: { type: "uri", value: "http://www.wikidata.org/entity/Q9000006" },
    title: { type: "literal", value: "Sunflowers" },
    img: { type: "uri", value: "https://picsum.photos/seed/6/800/1013" },
    inception: { type: "literal", value: "1888-01-01T00:00:00Z" },
    artistId: { type: "uri", value: "http://www.wikidata.org/entity/Q5582" },
    artist: { type: "literal", value: "Vincent van Gogh" },
  },
  {
    work: { type: "uri", value: "http://www.wikidata.org/entity/Q9000007" },
    title: { type: "literal", value: "Girl with a Pearl Earring" },
    img: { type: "uri", value: "https://picsum.photos/seed/7/800/909" },
    inception: { type: "literal", value: "1665-01-01T00:00:00Z" },
    artistId: { type: "uri", value: "http://www.wikidata.org/entity/Q41264" },
    artist: { type: "literal", value: "Johannes Vermeer" },
  },
  {
    work: { type: "uri", value: "http://www.wikidata.org/entity/Q9000008" },
    title: { type: "literal", value: "The Milkmaid" },
    img: { type: "uri", value: "https://picsum.photos/seed/8/800/889" },
    inception: { type: "literal", value: "1658-01-01T00:00:00Z" },
    artistId: { type: "uri", value: "http://www.wikidata.org/entity/Q41264" },
    artist: { type: "literal", value: "Johannes Vermeer" },
  },
  {
    work: { type: "uri", value: "http://www.wikidata.org/entity/Q9000009" },
    title: { type: "literal", value: "The Calling of Saint Matthew" },
    img: { type: "uri", value: "https://picsum.photos/seed/9/800/755" },
    inception: { type: "literal", value: "1600-01-01T00:00:00Z" },
    artistId: { type: "uri", value: "http://www.wikidata.org/entity/Q42207" },
    artist: { type: "literal", value: "Caravaggio" },
  },
  {
    work: { type: "uri", value: "http://www.wikidata.org/entity/Q9000010" },
    title: { type: "literal", value: "The Thinker" },
    img: { type: "uri", value: "https://picsum.photos/seed/10/800/1067" },
    inception: { type: "literal", value: "1904-01-01T00:00:00Z" },
    artistId: { type: "uri", value: "http://www.wikidata.org/entity/Q30755" },
    artist: { type: "literal", value: "Auguste Rodin" },
  },
  {
    work: { type: "uri", value: "http://www.wikidata.org/entity/Q9000011" },
    title: { type: "literal", value: "The Kiss" },
    img: { type: "uri", value: "https://picsum.photos/seed/11/800/1067" },
    inception: { type: "literal", value: "1882-01-01T00:00:00Z" },
    artistId: { type: "uri", value: "http://www.wikidata.org/entity/Q30755" },
    artist: { type: "literal", value: "Auguste Rodin" },
  },
];

export const SAMPLE_WORKS = parseRows(ArtworkListRowSchema, SAMPLE_WORK_ROWS);

export const SOURCE_IDS = new Map<string, string>();

export const makeWorks = (
  artistId: string,
  count: number,
): ArtworkListItem[] => {
  const own = SAMPLE_WORKS.filter((w) => w.artistId === artistId);
  const base = own.length > 0 ? own : SAMPLE_WORKS;
  return Array.from({ length: count }, (_, i) => {
    const sample = base[i % base.length];
    const newId = `Q9${artistId.slice(1)}${String(i).padStart(3, "0")}`;
    SOURCE_IDS.set(newId, sample.id);
    return { ...sample, id: newId };
  });
};
