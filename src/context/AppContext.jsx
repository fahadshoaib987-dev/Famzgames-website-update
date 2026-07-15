import { createContext, useContext, useState, useCallback, useRef } from 'react';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [loading, setLoading] = useState(true);

  // Imperative refs instead of state: these update on every mousemove / scroll
  // frame, so keeping them out of React state avoids re-rendering the whole tree.
  const mouseRef = useRef({ x: 0, y: 0 });
  const scrollProgressRef = useRef(0);
  const activeGameRef = useRef(0);

  const finishLoading = useCallback(() => setLoading(false), []);
  const setScrollProgress = useCallback((v) => {
    scrollProgressRef.current = v;
  }, []);
  const setActiveGame = useCallback((v) => {
    activeGameRef.current = v;
  }, []);

  return (
    <AppContext.Provider
      value={{
        loading,
        finishLoading,
        mouseRef,
        scrollProgressRef,
        setScrollProgress,
        activeGameRef,
        setActiveGame,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
