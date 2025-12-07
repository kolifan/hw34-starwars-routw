import Navigation from "./Navigation.tsx";
import {useLocation} from "react-router";
import {characters} from "../utils/constants.ts";

type Heroes = keyof typeof characters;

const Header = () => {
    const {pathname} = useLocation();
    const parts = pathname.split("/");
    let heroName = "Luke Skywalker";
    if (parts[1].toLowerCase() === "about%20me" && parts[2]) {
        heroName = (parts[2] in characters) ? characters[parts[2] as Heroes].name.toUpperCase() : "!!! Error !!!";
    }
    return (
        <header className="rounded-t-3xl bg-grey">
            <Navigation/>
            <h1 className="text-center text-4xl py-6">{heroName}</h1>
        </header>
    )
}

export default Header;