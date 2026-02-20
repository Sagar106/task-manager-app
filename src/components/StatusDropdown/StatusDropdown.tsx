import { useEffect, useRef, useState } from "react";
import styles from "./StatusDropdown.module.css";

interface Props {
  value: boolean;
  onChange: (val: boolean) => void;
}

const StatusDropdown = ({ value, onChange }: Props) => {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <div className={styles.wrapper} ref={ref}>
      <div className={styles.trigger} onClick={() => setOpen(!open)}>
        <span
          className={`${styles.dot} ${value ? styles.green : styles.pending}`}
        />
        {value ? "Completed" : "Not Completed"}
      </div>

      {open && (
        <div className={styles.menu}>
          <div
            className={styles.option}
            onClick={() => {
              onChange(false);
              setOpen(false);
            }}
          >
            <span className={`${styles.dot} ${styles.pending}`} />
            Not Completed
          </div>

          <div
            className={styles.option}
            onClick={() => {
              onChange(true);
              setOpen(false);
            }}
          >
            <span className={`${styles.dot} ${styles.green}`} />
            Completed
          </div>
        </div>
      )}
    </div>
  );
};

export default StatusDropdown;
