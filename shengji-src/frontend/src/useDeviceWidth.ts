import * as React from "react";

/// The width phones give a page with no viewport meta.
const DEFAULT_WIDTH = 980;

/// Zoomed out so the default width fits the screen, as when a page without
/// a viewport meta loads. (Only taking the meta away keeps the zoom, which
/// leaves the wide page zoomed in and off-centre.)
const fitDefaultWidth = (): string => {
  const { width, height, orientation } = window.screen;
  const landscape = orientation?.type.startsWith("landscape") === true;
  const across = (landscape ? Math.max : Math.min)(width, height);
  const scale = Math.min(1, across / DEFAULT_WIDTH).toFixed(3);
  return `width=${DEFAULT_WIDTH}, initial-scale=${scale}`;
};

const setViewport = (content: string): void => {
  let meta = document.querySelector<HTMLMetaElement>("meta[name=viewport]");
  if (meta === null) {
    meta = document.createElement("meta");
    meta.name = "viewport";
    document.head.appendChild(meta);
  }
  meta.content = content;
};

/// The app has no viewport meta (the game table needs the desktop layout), so
/// phones render pages at ~980px. Pages that are laid out for narrow screens
/// opt in to the device width while they are open.
export const useDeviceWidth = (active = true): void => {
  React.useEffect(() => {
    if (!active) {
      return;
    }
    setViewport("width=device-width, initial-scale=1");
    return () => setViewport(fitDefaultWidth());
  }, [active]);
};
