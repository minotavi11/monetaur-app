import { MovementSchema, type Movement } from "../schemas/curated";
import { CURATED_ARTIST_IDS } from "./artists";
export const MOVEMENTS: Movement[] = [
  { id: "Q4692", name: "Renaissance", startYear: 1400, endYear: 1600 },
  { id: "Q131808", name: "Mannerism", startYear: 1520, endYear: 1600 },
  { id: "Q37853", name: "Baroque", startYear: 1600, endYear: 1750 },
  { id: "Q122960", name: "Rococo", startYear: 1730, endYear: 1780 },
  { id: "Q14378", name: "Neoclassicism", startYear: 1760, endYear: 1850 },
  { id: "Q37068", name: "Romanticism", startYear: 1800, endYear: 1850 },
  { id: "Q10857409", name: "Realism", startYear: 1840, endYear: 1880 },
  { id: "Q40415", name: "Impressionism", startYear: 1860, endYear: 1890 },
  { id: "Q166713", name: "Post-Impressionism", startYear: 1886, endYear: 1905 },
  { id: "Q164800", name: "Symbolism", startYear: 1880, endYear: 1910 },
  { id: "Q34636", name: "Art Nouveau", startYear: 1890, endYear: 1910 },
  { id: "Q42934", name: "Cubism", startYear: 1907, endYear: 1922 },
];

export function getMovementById(id: string): Movement | undefined {
  return MOVEMENTS.find((movement) => movement.id === id);
}

export const CURATED_MOVEMENT_IDS: Set<string> = new Set(
  MOVEMENTS.map((movement) => movement.id),
);

if (__DEV__) {
  MOVEMENTS.forEach((movement, index) => {
    const result = MovementSchema.safeParse(movement);
    if (!result.success) {
      throw new Error(
        `Bad movement at index ${index} (${movement.name}): ${result.error.message}`,
      );
    }
  });

  MOVEMENTS.forEach((movement) => {
    if (!CURATED_ARTIST_IDS.has(movement.id)) {
      throw new Error(
        `Bad movement at index ${movement.id} (${movement.name}) : movementId ${movement.id} is not in CURATED_ARTIST_IDS`,
      );
    }
  });
}
