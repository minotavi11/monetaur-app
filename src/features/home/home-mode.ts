export type HomeMode =
  | { kind: "artistOfTheDay" }
  | { kind: "artist"; artistId: string }
  | { kind: "movement"; movementId: string }
  | { kind: "search"; query: string };
