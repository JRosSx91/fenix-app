import type { Trophy } from "../data/trophies.data";

interface Props {
  trophy: Trophy;
  isCompleted: boolean;
  onToggle: () => void;
}

export const TrophyItem: React.FC<Props> = ({
  trophy,
  isCompleted,
  onToggle,
}) => {
  const trophyTypeClass = `trophy-icon trophy-${trophy.type.toLowerCase()}`;
  const completedClass = isCompleted ? "completed" : "";

  return (
    <div className={`trophy-item ${completedClass}`} onClick={onToggle}>
      <span className={trophyTypeClass}>{trophy.type[0]}</span>
      <div className="trophy-details">
        <p className="trophy-title">{trophy.title}</p>
        <p className="trophy-condition">{trophy.condition}</p>
      </div>
      <div className="trophy-checkbox">{isCompleted ? "✔️" : "🔲"}</div>
    </div>
  );
};
