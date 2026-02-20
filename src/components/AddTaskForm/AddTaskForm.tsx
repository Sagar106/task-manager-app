import { useState } from "react";
import styles from "./AddTaskForm.module.css";
import { IoMdArrowRoundBack } from "react-icons/io";
import StatusDropdown from "../StatusDropdown/StatusDropdown";

interface Props {
  initialValue?: string;
  initialCompleted?: boolean;
  onSubmit: (title: string, completed: boolean) => void;
  handleBackButton: () => void;
}

const AddTaskForm = ({
  initialValue = "",
  initialCompleted = false,
  onSubmit,
  handleBackButton,
}: Props) => {
  const [input, setInput] = useState(initialValue);
  const [completed, setCompleted] = useState(initialCompleted ?? false);
  const [errorMsg, setErrorMsg] = useState<string>("");

  const submit = () => {
    if (!input.trim()) {
      setErrorMsg("Title is required to add a task");
      return;
    }
    onSubmit(input.trim(), completed);
  };

  return (
    <div className={styles.mainDiv}>
      <div className={styles.header}>
        <button onClick={handleBackButton}>
          <IoMdArrowRoundBack />
        </button>
        <h1>{initialValue ? "Edit Task" : "Add Task"}</h1>
      </div>

      <div className={styles.formContainer}>
        <input
          value={input}
          placeholder="Enter the title"
          onChange={(e) => setInput(e.target.value)}
        />
        {errorMsg && (
          <div className={styles.errorMsg}>
            <p>{errorMsg}</p>
          </div>
        )}
        {initialValue && (
          <StatusDropdown value={completed} onChange={setCompleted} />
        )}

        <span className={styles.buttonContainer}>
          <button className={styles.cancelBtn} onClick={handleBackButton}>
            Cancel
          </button>
          <button className={styles.addBtn} onClick={submit}>
            {initialValue ? "Update" : "Add"}
          </button>
        </span>
      </div>
    </div>
  );
};

export default AddTaskForm;
