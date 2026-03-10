import { useEffect, useState } from "react";
import init, { greet } from "./wasm_pkg/wasm_crate.js";

export default function App() {
    const [msg, setMsg] = useState("Loading wasm...");

    useEffect(() => {
        (async () => {
            await init();
            setMsg(greet("Nathan"));
        })().catch(console.error);
    }, []);

    return <div>{msg}</div>;
}