import "./App.css";
import { Route, Routes } from "react-router-dom";
import TaskPage from "./pages/TaskPage/TaskPage";
import { useTasks } from "./hooks/useTasks";
import TaskFormPage from "./pages/TaskFormPage/TaskFormPage";
import Snackbar from "./components/Snackbar/Snackbar";
import { useState } from "react";

function App() {
  const taskState = useTasks();

  const [snackbar, setSnackbar] = useState({
    show: false,
    message: "",
  });

  const showSnackbar = (message: string) => {
    setSnackbar({ show: true, message });
  };

  const closeSnackbar = () => {
    setSnackbar({ show: false, message: "" });
  };

  return (
    <>
      <Routes>
        <Route
          path="/"
          element={<TaskPage {...taskState} showSnackbar={showSnackbar} />}
        />
        <Route
          path="/add"
          element={<TaskFormPage {...taskState} showSnackbar={showSnackbar} />}
        />
        <Route
          path="/edit/:id"
          element={<TaskFormPage {...taskState} showSnackbar={showSnackbar} />}
        />
      </Routes>

      <Snackbar
        message={snackbar.message}
        show={snackbar.show}
        onClose={closeSnackbar}
      />
    </>
  );
}

export default App;
