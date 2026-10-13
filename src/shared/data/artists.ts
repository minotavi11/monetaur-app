import { CuratedArtistSchema, type CuratedArtist } from "../schemas/curated";
import { CURATED_MOVEMENT_IDS, MOVEMENTS } from "./movements";

export const ARTISTS: CuratedArtist[] = [
  {
    id: "Q296",
    name: "Claude Monet",
    birthYear: 1840,
    deathYear: 1926,
    movementId: "Q40415",
    movementName: "Impressionism",
    occupations: ["painter"],
  },
  {
    id: "Q5582",
    name: "Vincent van Gogh",
    birthYear: 1853,
    deathYear: 1890,
    movementId: "Q166713",
    movementName: "Post-Impressionism",
    occupations: ["painter"],
  },
  {
    id: "Q41264",
    name: "Johannes Vermeer",
    birthYear: 1632,
    deathYear: 1675,
    movementId: "Q37853",
    movementName: "Baroque",
    occupations: ["painter"],
  },
  {
    id: "Q42207",
    name: "Caravaggio",
    birthYear: 1571,
    deathYear: 1610,
    movementId: "Q37853",
    movementName: "Baroque",
    occupations: ["painter"],
  },
  {
    id: "Q5598",
    name: "Rembrandt",
    birthYear: 1606,
    deathYear: 1669,
    movementId: "Q37853",
    movementName: "Baroque",
    occupations: ["painter"],
  },
  {
    id: "Q762",
    name: "Leonardo da Vinci",
    birthYear: 1452,
    deathYear: 1519,
    movementId: "Q1474884",
    movementName: "High Renaissance",
    occupations: ["painter"],
  },
  {
    id: "Q5592",
    name: "Michelangelo",
    birthYear: 1475,
    deathYear: 1564,
    movementId: "Q1474884",
    movementName: "High Renaissance",
    occupations: ["painter", "sculptor"],
  },
  {
    id: "Q5597",
    name: "Raphael",
    birthYear: 1483,
    deathYear: 1520,
    movementId: "Q1474884",
    movementName: "High Renaissance",
    occupations: ["painter"],
  },
  {
    id: "Q47551",
    name: "Titian",
    birthYear: 1488,
    deathYear: 1576,
    movementId: "Q1474884",
    movementName: "High Renaissance",
    occupations: ["painter"],
  },
  {
    id: "Q301",
    name: "El Greco",
    birthYear: 1541,
    deathYear: 1614,
    movementId: "Q131808",
    movementName: "Mannerism",
    occupations: ["painter"],
  },
  {
    id: "Q297",
    name: "Diego Velázquez",
    birthYear: 1599,
    deathYear: 1660,
    movementId: "Q37853",
    movementName: "Baroque",
    occupations: ["painter"],
  },
  {
    id: "Q5599",
    name: "Peter Paul Rubens",
    birthYear: 1577,
    deathYear: 1640,
    movementId: "Q37853",
    movementName: "Baroque",
    occupations: ["painter"],
  },
  {
    id: "Q160538",
    name: "Gian Lorenzo Bernini",
    birthYear: 1598,
    deathYear: 1680,
    movementId: "Q37853",
    movementName: "Baroque",
    occupations: ["sculptor"],
  },
  {
    id: "Q183221",
    name: "Antoine Watteau",
    birthYear: 1684,
    deathYear: 1721,
    movementId: "Q122960",
    movementName: "Rococo",
    occupations: ["painter"],
  },
  {
    id: "Q127171",
    name: "Jean-Honoré Fragonard",
    birthYear: 1732,
    deathYear: 1806,
    movementId: "Q122960",
    movementName: "Rococo",
    occupations: ["painter"],
  },
  {
    id: "Q83155",
    name: "Jacques-Louis David",
    birthYear: 1748,
    deathYear: 1825,
    movementId: "Q14378",
    movementName: "Neoclassicism",
    occupations: ["painter"],
  },
  {
    id: "Q5547",
    name: "Antonio Canova",
    birthYear: 1757,
    deathYear: 1822,
    movementId: "Q14378",
    movementName: "Neoclassicism",
    occupations: ["sculptor"],
  },
  {
    id: "Q5432",
    name: "Francisco Goya",
    birthYear: 1746,
    deathYear: 1828,
    movementId: "Q37068",
    movementName: "Romanticism",
    occupations: ["painter"],
  },
  {
    id: "Q33477",
    name: "Eugène Delacroix",
    birthYear: 1798,
    deathYear: 1863,
    movementId: "Q37068",
    movementName: "Romanticism",
    occupations: ["painter"],
  },
  {
    id: "Q34618",
    name: "Gustave Courbet",
    birthYear: 1819,
    deathYear: 1877,
    movementId: "Q10857409",
    movementName: "Realism",
    occupations: ["painter"],
  },
  {
    id: "Q40599",
    name: "Édouard Manet",
    birthYear: 1832,
    deathYear: 1883,
    movementId: "Q10857409",
    movementName: "Realism",
    occupations: ["painter"],
  },
  {
    id: "Q46373",
    name: "Edgar Degas",
    birthYear: 1834,
    deathYear: 1917,
    movementId: "Q40415",
    movementName: "Impressionism",
    occupations: ["painter"],
  },
  {
    id: "Q39931",
    name: "Pierre-Auguste Renoir",
    birthYear: 1841,
    deathYear: 1919,
    movementId: "Q40415",
    movementName: "Impressionism",
    occupations: ["painter"],
  },
  {
    id: "Q35548",
    name: "Paul Cézanne",
    birthYear: 1839,
    deathYear: 1906,
    movementId: "Q166713",
    movementName: "Post-Impressionism",
    occupations: ["painter"],
  },
  {
    id: "Q34013",
    name: "Georges Seurat",
    birthYear: 1859,
    deathYear: 1891,
    movementId: "Q166713",
    movementName: "Post-Impressionism",
    occupations: ["painter"],
  },
  {
    id: "Q34661",
    name: "Gustav Klimt",
    birthYear: 1862,
    deathYear: 1918,
    movementId: "Q164800",
    movementName: "Symbolism",
    occupations: ["painter"],
  },
  {
    id: "Q146691",
    name: "Alphonse Mucha",
    birthYear: 1860,
    deathYear: 1939,
    movementId: "Q34636",
    movementName: "Art Nouveau",
    occupations: ["painter"],
  },
  {
    id: "Q151152",
    name: "Juan Gris",
    birthYear: 1887,
    deathYear: 1927,
    movementId: "Q42934",
    movementName: "Cubism",
    occupations: ["painter"],
  },
  {
    id: "Q30755",
    name: "Auguste Rodin",
    birthYear: 1840,
    deathYear: 1917,
    movementId: "Q164800",
    movementName: "Symbolism",
    occupations: ["sculptor"],
  },
  {
    id: "Q37562",
    name: "Donatello",
    birthYear: 1386,
    deathYear: 1466,
    movementId: "Q1474884",
    movementName: "High Renaissance",
    occupations: ["sculptor"],
  },
];

export function getArtistById(id: string): CuratedArtist | undefined {
  return ARTISTS.find((artist) => artist.id === id);
}

export const CURATED_ARTIST_IDS: Set<string> = new Set(
  ARTISTS.map((artist) => artist.id),
);

if (__DEV__) {
  ARTISTS.forEach((artist, index) => {
    const result = CuratedArtistSchema.safeParse(artist);
    if (!result.success) {
      throw new Error(
        `Bad artist at index ${index} (${artist.name}): ${result.error.message}`,
      );
    }
  });

  ARTISTS.forEach((artist, index) => {
    if (!CURATED_MOVEMENT_IDS.has(artist.movementId)) {
      throw new Error(
        `Bad artist at index ${index} (${artist.name}): movementId ${artist.movementId} is not in CURATED_MOVEMENT_IDS`,
      );
    }
  });

  MOVEMENTS.forEach((movement) => {
    const hasArtist = ARTISTS.some(
      (artist) => artist.movementId === movement.id,
    );
    if (!hasArtist) {
      throw new Error(
        `Movement ${movement.name} (${movement.id}) has no artist`,
      );
    }
  });
}
