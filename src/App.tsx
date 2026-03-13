import { useEffect, useRef, useState } from "react";
import init, { Game } from "./wasm_pkg/wasm_crate";
import background from "./assets/background.png";
import GameLayer from "./components/GameLayer";
import ControlsLayer from "./components/ControlsLayer";
import "./App.css";

type ProjectileState = {
    active: boolean;
    x: number;
    y: number;
};

export default function App() {
    const gameRef = useRef<Game | null>(null);
    const animationFrameRef = useRef<number | null>(null);
    const lastTimeRef = useRef<number | null>(null);

    const [projectile, setProjectile] = useState<ProjectileState>({
        active: false,
        x: 0,
        y: 0,
    });

    useEffect(() => {
        let mounted = true;
        const start = async () => {
            await init();
            const game = new Game();
            gameRef.current = game;

            const tick = (time: number) => {
                if (!mounted || !gameRef.current) return;

                const last = lastTimeRef.current ?? time;
                let dt = (time - last) / 1000;
                lastTimeRef.current = time;
                if (dt > 0.05) dt = 0.05;
                gameRef.current.update(dt);

                setProjectile({
                    active: gameRef.current.projectile_active(),
                    x: gameRef.current.projectile_x(),
                    y: gameRef.current.projectile_y(),
                });
                animationFrameRef.current = requestAnimationFrame(tick);
            };
            animationFrameRef.current = requestAnimationFrame(tick);
        };

        start().catch(console.error);

        return () => {
            mounted = false;
            if (animationFrameRef.current !== null) {
                cancelAnimationFrame(animationFrameRef.current);
            }
        };
    }, []);

    const handleFire = () => {
        gameRef.current?.fire();
    };

    return (
        <div className="viewport">
            <div className="game-scene">
                <img className="background-image" src={background} alt="Background" />
                <GameLayer projectile={projectile} />
                <ControlsLayer onFire={handleFire} />
            </div>
        </div>
    );
}