import { createContext, useContext, useState } from "react";

// Context for tracking which recipe cards are expanded
const ExpandedRecipesContext = createContext(null);

export const ExpandedRecipesProvider = ({ children }) => {
  const [expandedIds, setExpandedIds] = useState([]);

  const toggleExpanded = (id) => {
    setExpandedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const isExpanded = (id) => expandedIds.includes(id);

  const clearExpanded = () => setExpandedIds([]);

  return (
    <ExpandedRecipesContext.Provider
      value={{ expandedIds, toggleExpanded, isExpanded, clearExpanded }}
    >
      {children}
    </ExpandedRecipesContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useExpandedRecipesContext = () => useContext(ExpandedRecipesContext);
