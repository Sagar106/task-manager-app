import { useLocation, useNavigate } from "react-router-dom";
import type { Task } from "../../types/task";
import TaskList from "../../components/TaskList/TaskList";
import styles from "./TaskPage.module.css";
import { useMemo, useState } from "react";
import { CiSearch } from "react-icons/ci";
import FilterDropdown from "../../components/FilterDropdown/FilterDropdown";

interface Props {
  tasks: Task[];
  deleteTask: (id: string) => void;
  showSnackbar: (message: string) => void;
}

type Filter = "all" | "completed" | "not completed";

const TaskPage = ({ tasks, deleteTask, showSnackbar }: Props) => {
  const [search, setSearch] = useState<string>("");
  const [filter, setFilter] = useState<Filter>("all");
  const navigate = useNavigate();
  const location = useLocation();

  const isHomePage = location.pathname === "/";

  const handleNavigate = () => {
    navigate("/add");
  };

  const handleDelete = (id: string) => {
    deleteTask(id);
    showSnackbar("Task deleted successfully");
  };

  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => {
      const matchesSearch = task.title
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesFilter =
        filter === "all"
          ? true
          : filter === "completed"
            ? task.completed
            : !task.completed;

      return matchesSearch && matchesFilter;
    });
  }, [tasks, search, filter]);

  return (
    <div className={styles.mainDiv}>
      <div className={styles.header}>
        <h1>Todo App</h1>
      </div>

      <div className={styles.toolbar}>
        <div className={styles.searchBox}>
          <CiSearch className={styles.searchIcon} />

          <input
            placeholder="Search To-Do"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className={styles.searchInput}
          />
        </div>

        <div>
          <FilterDropdown value={filter} onChange={setFilter} />
        </div>
      </div>

      <TaskList tasks={filteredTasks} onDelete={handleDelete} />

      {isHomePage && (
        <button className={styles.button} onClick={handleNavigate}>
          +
        </button>
      )}
    </div>
  );
};

export default TaskPage;
