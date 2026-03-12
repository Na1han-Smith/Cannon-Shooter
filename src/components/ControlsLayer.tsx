import fireImg from "../assets/fire.png";

type Props = {
    onFire?: () => void;
};

export default function ControlsLayer({ onFire }: Props) {
    return (
        <div className="controls-layer">
            <button className="fire-button" onClick={onFire}>
                <img src={fireImg} alt="Fire" />
            </button>
        </div>
    );
}