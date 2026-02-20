import { useEffect } from "react";
import styles from "./Snackbar.module.css";

interface Props {
  message: string;
  show: boolean;
  onClose: () => void;
}

const Snackbar = ({ message, show, onClose }: Props) => {
  useEffect(() => {
    if (!show) return;

    const timer = setTimeout(() => {
      onClose();
    }, 3000);

    return () => {
      clearTimeout(timer);
    };
  }, [show, onClose]);

  return (
    <div className={`${styles.snackbar} ${show ? styles.show : ""}`}>
      {message}
    </div>
  );
};

export default Snackbar;
