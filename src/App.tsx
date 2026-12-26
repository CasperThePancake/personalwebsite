import { useCallback, useEffect, useState } from "react";
import { Frame } from "./Frame";
import {
  NavigationContext,
  type PageId,
  ROUTES,
  PATHS,
  NAMES,
} from "./navigation";

import { Home } from "./pages/Home";
import { Contact } from "./pages/Contact";
import { WorldMap } from "./pages/WorldMap";
import { GameOfLife } from "./pages/GameOfLife";
import { MantineProvider } from "@mantine/core";
import { Games } from "./pages/Games";

function getInitialPage(): PageId {
  return ROUTES[window.location.pathname] ?? "home";
}

export function App() {
  const [activePage, setActivePage] = useState<PageId>(getInitialPage);

  useEffect(() => {
    document.title = NAMES[activePage] ?? "Casper Vermeeren";
  }, [activePage]);

  // Handle browser Back / Forward buttons
  useEffect(() => {
    const handlePopState = () => {
      setActivePage(ROUTES[window.location.pathname] ?? "home");
    };
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  const navigateTo = useCallback((page: PageId) => {
    const path = PATHS[page];
    if (window.location.pathname !== path) {
      window.history.pushState(null, "", path);
    }
    setActivePage(page);
  }, []);

  return (
    <MantineProvider>
      <NavigationContext.Provider value={navigateTo}>
        <Frame activePage={activePage}>
          {activePage === "home" && <Home />}
          {activePage === "contact" && <Contact />}
          {activePage === "worldmap" && <WorldMap />}
          {activePage === "games" && <Games />}
          {activePage === "gameoflife" && <GameOfLife />}
        </Frame>
      </NavigationContext.Provider>
    </MantineProvider>
  );
}

export default App;
