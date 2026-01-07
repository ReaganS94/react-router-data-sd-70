import { createBrowserRouter } from "react-router";
import HomePage from "./pages/HomePage";
import Posts, {
  action as postsAction,
  loader as postsLoader,
} from "./pages/Posts";
import AppLayout from "./components/layout/AppLayout";
import ErrorPage from "./pages/ErrorPage";

export const router = createBrowserRouter([
  {
    element: <AppLayout />,
    errorElement: <ErrorPage />,
    ErrorBoundary: ErrorPage,
    children: [
      {
        path: "/",
        element: <HomePage />,
      },
      {
        path: "/posts",
        element: <Posts />,
        loader: postsLoader,
        action: postsAction,
      },
    ],
  },
]);
