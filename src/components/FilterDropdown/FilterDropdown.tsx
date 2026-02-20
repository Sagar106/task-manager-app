import { useEffect, useRef, useState } from "react";
import styles from "./FilterDropdown.module.css";

export type Filter = "all" | "completed" | "not completed";

interface Props {
  value: Filter;
  onChange: (val: Filter) => void;
}

const FilterDropdown = ({ value, onChange }: Props) => {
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
        {value === "all"
          ? "All"
          : value === "completed"
            ? "Completed"
            : "Not Completed"}
      </div>

      {open && (
        <div className={styles.menu}>
          {["all", "completed", "not completed"].map((item) => (
            <div
              key={item}
              className={styles.option}
              onClick={() => {
                onChange(item as Filter);
                setOpen(false);
              }}
            >
              {item === "all"
                ? "All"
                : item === "completed"
                  ? "Completed"
                  : "Not Completed"}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default FilterDropdown;
