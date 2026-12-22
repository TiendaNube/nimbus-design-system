import React, { useCallback, useMemo, useRef, useState } from "react";

import { themes } from "./themeProvider.definitions";
import { type ThemeProviderProps } from "./themeProvider.types";
import { ThemeProviderContext } from "./contexts";

const ThemeProvider: React.FC<ThemeProviderProps> = ({
  children,
  theme = "base",
  ...rest
}) => {
  const refThemeProvider = useRef<HTMLDivElement | null>(null);
  const [rootElement, setRootElement] = useState<HTMLDivElement | null>(null);

  const handleRootRef = useCallback((node: HTMLDivElement | null) => {
    refThemeProvider.current = node;
    setRootElement(node);
  }, []);

  // `refThemeProvider.current` is null during the first render, and writing to
  // a ref does not re-render. `rootElement` is not read below: it is a
  // dependency so the context value changes once the root is mounted, which
  // re-renders the consumers that portal into `refThemeProvider.current`
  // (Modal, Sidebar, Tooltip, Popover, TimePicker).
  const context = useMemo(
    () => ({ refThemeProvider, currentTheme: theme }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [refThemeProvider, theme, rootElement]
  );

  return (
    <div className={themes[theme]} {...rest} ref={handleRootRef}>
      <ThemeProviderContext.Provider value={context}>
        {children}
      </ThemeProviderContext.Provider>
    </div>
  );
};

ThemeProvider.displayName = "ThemeProvider";

export { ThemeProvider };
