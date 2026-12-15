import Login from "../../features/auth/pages/Login";
import Signup from "../../features/auth/pages/Signup";

const authRoutes = [
    {
        path: "/login",
        element: <Login />
    },
    {
        path: "/signup",
        element: <Signup />
    }
];

export default authRoutes;
