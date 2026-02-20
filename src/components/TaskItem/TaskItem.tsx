import { useNavigate } from "react-router-dom";
import type { Task } from "../../types/task";
import styles from "./TaskItem.module.css";
import { GrFormEdit } from "react-icons/gr";
import { RiDeleteBin5Line } from "react-icons/ri";

interface Props {
  task: Task;
  onDelete: () => void;
}

const TaskItem = ({ task, onDelete }: Props) => {
  const navigate = useNavigate();

  return (
    <div className={styles.card}>
      <div className={styles.headingContainer}>
        <div className={styles.leftSection}>
          <div className={styles.avatar}>
            {task.title.charAt(0).toUpperCase()}
          </div>

          <span
            className={`${styles.taskTitle} ${
              task.completed ? styles.completedText : ""
            }`}
          >
            {task.title}
          </span>
        </div>

        <span className={styles.status}>
          <span
            className={`${styles.statusDot} ${
              task.completed ? styles.greenDot : styles.pendingDot
            }`}
          />
          {task.completed ? "Completed" : "Not Completed"}
        </span>
      </div>

      <div className={styles.buttonContainer}>
        <button
          className={styles.editBtn}
          onClick={() => navigate(`/edit/${task.id}`)}
        >
          <GrFormEdit />
        </button>
        <button className={styles.delBtn} onClick={onDelete}>
          <RiDeleteBin5Line />
        </button>
      </div>
    </div>
  );
};

export default TaskItem;
