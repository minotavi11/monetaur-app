import { useState } from "react";
import { type HomeMode } from "../home-mode";

export function useHomeMode() {
  const [mode, setMode] = useState<HomeMode>({ kind: "artistOfTheDay" });
  const [search, setSearch] = useState("");

  const selectMovement = (movementId: string) => {
    setMode({ kind: "movement", movementId });
    setSearch("");
  };

  const clearMovement = () => {
    setMode({ kind: "artistOfTheDay" });
  };

  const clearAll = () => {
    setMode({ kind: "artistOfTheDay" });
    setSearch("");
  };
  const changeSearch = (query: string) => {
    setMode({ kind: "artistOfTheDay" });
    //TODO: switch to search mode (B3-06) setMode({ kind: "search", query });
    setSearch(query);
  };

  return {
    mode,
    search,
    selectMovement,
    clearAll,
    clearMovement,
    changeSearch,
  };
}
