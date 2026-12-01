import { createBrowserRouter } from "react-router";
import AuthLayout from "../layouts/AuthLayout";
import MainLayout from "../layouts/MainLayout";
import RegisterV2 from "../pages/RegisterV2";
import LoginV2 from "../pages/LoginV2";
import HomeV2 from "../pages/HomeV2";

const router = createBrowserRouter([
    {
        Component: MainLayout,
        children: [
            {
                index: true,
                Component: HomeV2,
            },
        ],
    },
    {
        Component: AuthLayout,
        children: [
            {
                path: "login/v2",
                Component: LoginV2,
            },
            {
                path: "register/v2",
                Component: RegisterV2,
            },
        ],
    },
]);

export default router;
