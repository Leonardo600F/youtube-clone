import { createContext, useState, useContext, type ReactNode } from "react";

interface ComponentContextType {
    openMenu: boolean;
    setOpenMenu: React.Dispatch<React.SetStateAction<boolean>>;

    openButton: boolean;
    setOpenButton: React.Dispatch<React.SetStateAction<boolean>>;

    openShorts: boolean;
    setOpenShorts: React.Dispatch<React.SetStateAction<boolean>>;

    openPosts: boolean;
    setOpenPosts: React.Dispatch<React.SetStateAction<boolean>>;

    openBar: boolean;
    setOpenBar: React.Dispatch<React.SetStateAction<boolean>>;

    isFocused: boolean;
    setIsFocused: React.Dispatch<React.SetStateAction<boolean>>;
}

export const ComponentContext = createContext<ComponentContextType | null>(null);

export const useComponentContext = () => {
    const context = useContext(ComponentContext);

    if (!context) {
        throw new Error(
            "useComponentContext deve ser utilizado dentro de ComponentStorage"
        );
    }

    return context;
};

export const ComponentStorage = ({ children }: { children: ReactNode }) => {

    const [openMenu, setOpenMenu] = useState(false);
    const [openButton, setOpenButton] = useState(true);
    const [openShorts, setOpenShorts] = useState(true);
    const [openPosts, setOpenPosts] = useState(false);
    const [openBar, setOpenBar] = useState(false);
    const [isFocused, setIsFocused] = useState(false);

    return (
        <ComponentContext.Provider value={{
            openMenu, setOpenMenu,
            openButton, setOpenButton,
            openShorts, setOpenShorts,
            openPosts, setOpenPosts,
            openBar, setOpenBar,
            isFocused, setIsFocused
        }}>
            {children}
        </ComponentContext.Provider>
    )
}