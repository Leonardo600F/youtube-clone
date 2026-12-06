
import { createContext, useContext, useState, type ReactNode } from "react";

interface SearchContextData {
  search: string;
  setSearch: (inputValue: string) => void;
}

const SearchContext = createContext<SearchContextData | null>(null);

export const SearchProvider = ({ children }: { children: ReactNode }) => {
  const [search, setSearch] = useState(
    () => localStorage.getItem('searchTerm') || ''
  );

  return (
    <SearchContext.Provider value={{ search, setSearch }}>
      {children}
    </SearchContext.Provider>
  );
};

export function useSearchContext() {
  const context = useContext(SearchContext);

  if (!context) {
    throw new Error(
      "useSearchContext deve ser utilizado dentro de SearchProvider"
    );
  }

  return context;
}
