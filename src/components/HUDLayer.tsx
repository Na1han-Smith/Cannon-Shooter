type HUDLayerProps = {
    score: number;
};

export default function HUDLayer({ score }: HUDLayerProps) {
    return (
        <div className="hud-layer">
            <div className="hud-score">Score: {score}⭐</div>
        </div>
    );
}