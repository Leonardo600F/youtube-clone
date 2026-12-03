import { createContext, useContext, useState, type ReactNode } from "react";

interface CategoryContextData {
  categoryId: string;
  setCategoryId: (id: string) => void;
}

const CategoryContext = createContext<CategoryContextData | null>(null);

export const CategoryProvider = ({ children }: { children: ReactNode }) => {
  const [categoryId, setCategoryId] = useState('0');

  return (
    <CategoryContext.Provider value={{ categoryId, setCategoryId }}>
      {children}
    </CategoryContext.Provider>
  );
};

export function useCategoryContext() {
  const context = useContext(CategoryContext);

  if (!context) {
    throw new Error(
      "useCategoryContext deve ser utilizado dentro do CategoryProvider"
    );
  }

  return context;
}