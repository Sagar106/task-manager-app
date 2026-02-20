import { useNavigate, useParams } from "react-router-dom";
import AddTaskForm from "../../components/AddTaskForm/AddTaskForm";
import type { Task } from "../../types/task";

interface Props {
  tasks: Task[];
  addTask: (title: string) => void;
  updateTask: (id: string, title: string, completed: boolean) => void;
  showSnackbar: (message: string) => void;
}

const TaskFormPage = ({ tasks, addTask, updateTask, showSnackbar }: Props) => {
  const navigate = useNavigate();
  const { id } = useParams();

  const editingTask = tasks.find((t) => t.id === id);

  const handleSubmit = (title: string, completed: boolean) => {
    if (editingTask) {
      updateTask(editingTask.id, title, completed);
      showSnackbar("Task updated successfully");
    } else {
      addTask(title);
      showSnackbar("Task added successfully");
    }

    navigate("/");
  };

  return (
    <AddTaskForm
      key={editingTask?.id ?? "new"}
      initialValue={editingTask?.title}
      initialCompleted={editingTask?.completed}
      onSubmit={handleSubmit}
      handleBackButton={() => navigate("/")}
    />
  );
};

export default TaskFormPage;
