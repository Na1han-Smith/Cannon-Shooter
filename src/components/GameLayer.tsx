import cannonBarrel from "../assets/cannon.png";
import cannonBall from "../assets/cannonBall.png";

type Props = {
    projectile: {
        active: boolean;
        x: number;
        y: number;
    };
};

const WORLD_WIDTH = 2550;
const WORLD_HEIGHT = 1440;

export default function GameLayer({ projectile }: Props) {
    return (
        <div className="game-layer">
            <img className="cannon-barrel" src={cannonBarrel} alt="Cannon barrel" />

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
        </div>
    );
}