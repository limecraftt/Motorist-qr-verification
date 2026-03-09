import { createBrowserRouter, Navigate } from "react-router-dom";
import Home from "../pages/Landingpage/Home";
import Login from "../pages/auth/Login";
import SignUp from "../pages/auth/SignUp";
import Dashboard from "../pages/motorist/Dashboard";
import PublicProfile from "../pages/public/PublicProfile";
import PrivateRoute from "../components/auth/PrivateRoute";
import App from "../App";

const router = createBrowserRouter([
  {
    element: <App />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "/login",
        element: <Login />,
      },
      {
        path: "/signup",
        element: <SignUp />,
      },
      {
        path: "/motorist/dashboard",
        element: (
          <PrivateRoute>
            <Dashboard />
          </PrivateRoute>
        ),
      },
      // NEW: Public profile route - no authentication required
      {
        path: "/profile/:motoristId",
        element: <PublicProfile />,
      },
    ],
  },
]);

export default router;