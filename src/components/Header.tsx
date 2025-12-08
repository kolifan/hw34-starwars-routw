import Navigation from "./Navigation.tsx";
import {characters} from "../utils/constants.ts";
import {useContext} from "react";
import {Context} from "../utils/context";

type Heroes = keyof typeof characters;

const Header = () => {
    const context = useContext(Context);
    const heroId = context?.value ?? "luke";
    const heroName = (heroId in characters) ? characters[heroId as Heroes].name.toUpperCase() : "!!! Error !!!";
    return (
        <header className="rounded-t-3xl bg-grey">
            <Navigation/>
            <h1 className="text-center text-4xl py-6">{heroName}</h1>
        </header>
    )
}

export default Header;