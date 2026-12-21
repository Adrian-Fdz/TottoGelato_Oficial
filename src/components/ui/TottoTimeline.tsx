import styles from "./TottoTimeline.module.css";

type Props = {
  label: string;
  options: readonly { name: string; pose: string }[];
  active: number;
  onSelect: (index: number) => void;
  className?: string;
};

export default function TottoTimeline({ label, options, active, onSelect, className }: Props) {
  return (
    <div role="group" aria-label={label} data-totto-timeline className={`${styles.track} ${className ?? ""}`}>
      {options.map(({ name, pose }, index) => (
        <button key={name} type="button" aria-pressed={active === index} onClick={() => onSelect(index)}>
          <span aria-hidden="true" data-totto={pose} className="bottom-[calc(100%-0.6rem)] left-1/2 max-w-14 -translate-x-1/2 lg:max-w-20" />
          <span className={styles.point} aria-hidden="true" />
          {name}
        </button>
      ))}
    </div>
  );
}
