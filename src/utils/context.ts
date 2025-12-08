import {createContext} from "react";
import type {Dispatch, SetStateAction} from "react";

export type SWContextType = {
    value: string;
    setValue: Dispatch<SetStateAction<string>>;
};

export const Context = createContext<SWContextType | null>(null);