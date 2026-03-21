import cannonBarrel from "../assets/cannon.png";
import cannonBall from "../assets/cannonBall.png";
import explosionGif from "../assets/explosion.gif";
import targetImage from "../assets/target.png";

type Props = {
    angle: number;
    projectile: {
        active: boolean;
        x: number;
        y: number;
    };
    explosion: {
        active: boolean;
        x: number;
        y: number;
    };
    target: {
        x: number;
        y: number;
        radius: number;
    };
};

const WORLD_WIDTH = 2550;
const WORLD_HEIGHT = 1440;
const TARGET_Y_OFFSET = 35;

export default function GameLayer({ angle, projectile, explosion, target }: Props) {
    return (
        <div className="game-layer">
            <img
                className="cannon-barrel"
                src={cannonBarrel}
                alt="Cannon barrel"
                style={{
                    transform: `rotate(${-angle}deg)`,
                }}
            />

            <img
                className="target"
                src={targetImage}
                alt="Target"
                style={{
                    left: `${(target.x / WORLD_WIDTH) * 100}%`,
                    top: `${((target.y + TARGET_Y_OFFSET) / WORLD_HEIGHT) * 100}%`,
                    width: `${((target.radius * 2) / WORLD_WIDTH) * 100}%`,
                    aspectRatio: "1 / 1",
                    transform: "translate(-50%, -50%)",
                }}
            />

            {projectile.active && (
                <img
                    className="cannonball"
                    src={cannonBall}
                    alt="Cannon ball"
                    style={{
                        left: `${((projectile.x - 22) / WORLD_WIDTH) * 100}%`,
                        top: `${((projectile.y - 22) / WORLD_HEIGHT) * 100}%`,
                    }}
                />
            )}

            {explosion.active && (
                <img
                    className="explosion"
                    src={explosionGif}
                    alt="Explosion"
                    style={{
                        left: `${((explosion.x - 100) / WORLD_WIDTH) * 100}%`,
                        top: `${((explosion.y - 10) / WORLD_HEIGHT) * 100}%`,
                    }}
                />
            )}
        </div>
    );
}