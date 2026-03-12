import cannonBarrel from "../assets/cannon.png";
import cannonBall from "../assets/cannonBall.png";

export default function GameLayer() {
    return (
        <div className="game-layer">
            <img className="cannon-barrel" src={cannonBarrel} alt="Cannon barrel" />
            <img className="cannonball" src={cannonBall} alt="Cannon ball" />
        </div>
    );
}