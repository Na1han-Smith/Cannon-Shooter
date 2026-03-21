import { useEffect, useRef, useState } from "react";
import init, { Game } from "./wasm_pkg/wasm_crate";
import background from "./assets/background.png";
import GameLayer from "./components/GameLayer";
import ControlsLayer from "./components/ControlsLayer";
import HUDLayer from "./components/HUDLayer.tsx";
import "./App.css";

type ProjectileState = {
    active: boolean;
    x: number;
    y: number;
};

type ExplosionState = {
    active: boolean;
    x: number;
    y: number;
};

type TargetState = {
    x: number;
    y: number;
    radius: number;
};

export default function App() {
    const gameRef = useRef<Game | null>(null);
    const animationFrameRef = useRef<number | null>(null);
    const lastTimeRef = useRef<number | null>(null);

    const [score, setScore] = useState(0);
    const [angle, setAngle] = useState(30);
    const [power, setPower] = useState(1000);

    const [projectile, setProjectile] = useState<ProjectileState>({
        active: false,
        x: 0,
        y: 0,
    });

    const [explosion, setExplosion] = useState<ExplosionState>({
        active: false,
        x: 0,
        y: 0,
    });

    const [target, setTarget] = useState<TargetState>({
        x: 0,
        y: 0,
        radius: 45,
    });

    useEffect(() => {
        let mounted = true;

        const start = async () => {
            await init();

            const game = new Game();
            game.set_angle(angle);
            game.set_power(power);
            gameRef.current = game;

            setTarget({
                x: game.target_x(),
                y: game.target_y(),
                radius: game.target_radius(),
            });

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

                setTarget({
                    x: gameRef.current.target_x(),
                    y: gameRef.current.target_y(),
                    radius: gameRef.current.target_radius(),
                });
                setScore(gameRef.current.score());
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

    const handleAngleChange = (value: number) => {
        setAngle(value);
        gameRef.current?.set_angle(value);
    };

    const handlePowerChange = (value: number) => {
        setPower(value);
        gameRef.current?.set_power(value);
    };

    const handleFire = () => {
        if (!gameRef.current) return;
        const x = gameRef.current.barrel_tip_x();
        const y = gameRef.current.barrel_tip_y();

        setExplosion({
            active: true,
            x,
            y,
        });
        gameRef.current.fire();

        window.setTimeout(() => {
            setExplosion((prev) => ({
                ...prev,
                active: false,
            }));
        }, 1500);
    };

    return (
        <div className="viewport">
            <div className="game-scene">
                <img className="background-image" src={background} alt="Background" />
                <div className="game-shell">
                    <HUDLayer score={score} />
                    <GameLayer
                        angle={angle}
                        projectile={projectile}
                        explosion={explosion}
                        target={target}
                    />
                    <ControlsLayer
                        angle={angle}
                        power={power}
                        onAngleChange={handleAngleChange}
                        onPowerChange={handlePowerChange}
                        onFire={handleFire}
                    />
                </div>
            </div>
        </div>
    );
}