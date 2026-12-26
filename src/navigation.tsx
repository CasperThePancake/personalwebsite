import { createContext, useContext } from "react";

export type PageId = "home" | "contact" | "worldmap" | "games" | "gameoflife";

export const ROUTES: Record<string, PageId> = {
  "/": "home",
  "/contact": "contact",
  "/worldmap": "worldmap",
  "/games": "games",
  "/games/gameoflife": "gameoflife",
};

export const PATHS: Record<PageId, string> = {
  home: "/",
  contact: "/contact",
  worldmap: "/worldmap",
  games: "/games",
  gameoflife: "/games/gameoflife",
};

export const NAMES: Record<PageId, string> = {
  home: "Casper Vermeeren",
  contact: "Contact me",
  worldmap: "World map",
  games: "Games",
  gameoflife: "Game of Life",
};

export type NavigateTo = (page: PageId) => void;

export const NavigationContext = createContext<NavigateTo | null>(null);

export function useNavigateTo(): NavigateTo {
  const navigateTo = useContext(NavigationContext);
  if (!navigateTo) {
    throw new Error(
      "useNavigateTo must be used within a NavigationContext provider",
    );
  }
  return navigateTo;
}
