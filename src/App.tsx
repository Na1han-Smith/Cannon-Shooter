import background from "./assets/background.png";
import GameLayer from "./components/GameLayer";
import ControlsLayer from "./components/ControlsLayer";
import "./App.css";

// const GAME_WIDTH = 2550;
// const GAME_HEIGHT = 1440;

export default function App() {
    return (
        <div className="viewport">
            <div className="game-scene">
                <img className="background-image" src={background} alt="Background" />

                <GameLayer />
                <ControlsLayer />
            </div>
        </div>
    );
}