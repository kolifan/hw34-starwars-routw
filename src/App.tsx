import Header from "./components/Header.tsx";
import Main from "./components/Main.tsx";
import Footer from "./components/Footer.tsx";
import {SwContext} from "./components/SwContext";

function App() {

    return (
        <div className={'mx-2'}>
            <SwContext>
                <Header/>
                <Main/>
                <Footer/>
            </SwContext>
        </div>
    )
}

export default App
