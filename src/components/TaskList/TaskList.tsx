import type { Task } from "../../types/task";
import TaskItem from "../TaskItem/TaskItem";
import styles from "./TaskList.module.css";

interface Props {
  tasks: Task[];
  onDelete: (id: string) => void;
}

const TaskList = ({ tasks, onDelete }: Props) => {
  if (!tasks.length)
    return (
      <p className={styles.emptyTask}>
        No Tasks Yet! Please click on the add button below to add a new task
      </p>
    );

  return (
    <>
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onDelete={() => onDelete(task.id)}
        />
      ))}
    </>
  );
};

export default TaskList;
