import { useEffect, useState } from "react";
import init, { greet } from "./wasm_pkg/wasm_crate.js";
import background from "./assets/background.png";
import "./App.css";

export default function App() {
    const [msg, setMsg] = useState("Loading wasm...");

    useEffect(() => {
        (async () => {
            await init();
            setMsg(greet("Nathan"));
        })().catch(console.error);
    }, []);

    return (
        <div
            className="game-container"
            style={{ backgroundImage: `url(${background})` }}
        >
            <div className="hud">{msg}</div>
        </div>
    );
}