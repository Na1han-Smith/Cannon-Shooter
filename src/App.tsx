import { useEffect } from "react";
import init, { } from "./wasm_pkg/wasm_crate.js";
import background from "./assets/background.png";
import "./App.css";

export default function App() {

    useEffect(() => {
        (async () => {
            await init();
        })().catch(console.error);
    }, []);

    return (
        <div
            className="game-container"
            style={{ backgroundImage: `url(${background})` }}
        >
        </div>
    );
}