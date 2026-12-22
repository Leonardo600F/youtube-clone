import type { ReactNode } from "react";

export interface Post {
    icone: ReactNode;
    name: string;
    time: string;
    text: string;
    image: string;
    like: ReactNode;
    viewer: ReactNode;
    count?: ReactNode;
    deslike: ReactNode;
    share: ReactNode;
    comments: ReactNode;
    numbers: ReactNode;
    options: ReactNode;
}