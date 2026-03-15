import fireImg from "../assets/fire.png";

type Props = {
    angle: number;
    power: number;
    onAngleChange: (value: number) => void;
    onPowerChange: (value: number) => void;
    onFire?: () => void;
};

export default function ControlsLayer({
   angle,
   power,
   onAngleChange,
   onPowerChange,
   onFire,
}: Props) {
    return (
        <div className="controls-layer">
            <div className="angle-control">
                <label className="slider-label">Angle: {angle}°</label>
                <input
                    className="angle-slider"
                    type="range"
                    min={10}
                    max={80}
                    step={1}
                    value={angle}
                    onChange={(e) => onAngleChange(Number(e.target.value))}
                />
            </div>

            <div className="power-control">
                <label className="slider-label">Power: {power}</label>
                <input
                    className="power-slider"
                    type="range"
                    min={400}
                    max={2000}
                    step={10}
                    value={power}
                    onChange={(e) => onPowerChange(Number(e.target.value))}
                />
            </div>

            <button className="fire-button" onClick={onFire}>
                <img src={fireImg} alt="Fire" />
            </button>
        </div>
    );
}