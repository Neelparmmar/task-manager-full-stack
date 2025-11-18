import { createBrowserRouter, RouterProvider } from "react-router-dom";
import TaskLayout from "./pages/TaskLayout/TaskLayout";
import TaskAdd from "./components/TaskForm/TaskAdd";
import TaskEdit from "./components/TaskForm/TaskEdit";
import SignUp from "./Authentication/SignUp";
import SignIn from "./Authentication/SignIn";
import ErrorPage from "./pages/ErrorPage/ErrorPage";
import TaskList from "./components/TaskList/TaskList";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import ProtectedRoute from "./context/ProtectedRoute";
import TaskProvider from "./context/TaskProvider";

const App = () => {
  const router = createBrowserRouter([
    {
      path: "/",
      element: (
        <TaskProvider>
          {" "}
          <TaskLayout />
        </TaskProvider>
      ),
      errorElement: <ErrorPage />,
      children: [
        { index: true, element: <TaskList /> },
        {
          path: "addtask",
          element: (
            <ProtectedRoute>
              <TaskAdd />
            </ProtectedRoute>
          ),
        },
        {
          path: "edittask/:id",
          element: (
            <ProtectedRoute>
              <TaskEdit />
            </ProtectedRoute>
          ),
        },
      ],
    },
    { path: "/signup", element: <SignUp /> },
    { path: "/signin", element: <SignIn /> },
  ]);

  return (
    <>
      <RouterProvider router={router} />;
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        pauseOnHover
        draggable
        // theme="colored"
      />
    </>
  );
};

export default App;
