import {useState} from "react";
import type {PropsWithChildren} from "react";
import {Context} from "../utils/context.ts";

export const SwContext = ({ children }: PropsWithChildren) => {
    const [value, setValue] = useState<string>("luke");

    return (
        <Context.Provider value={{ value, setValue }}>
            {children}
        </Context.Provider>
    );
};