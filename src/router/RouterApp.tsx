import { createBrowserRouter } from "react-router";
import { LoginPage } from "../modules/auth/LoginPage";
import { AdminPage } from "../modules/admin/AdminPage";
import { AuthenticatedRoute, NotAuthenticatedRoute } from "./custom/RouterProtected";

export const routerApp = createBrowserRouter([
    {
        index: true,
        element: <AuthenticatedRoute> <AdminPage /> </AuthenticatedRoute>
    },
    {
        path: "login",
        element: <NotAuthenticatedRoute> <LoginPage /> </NotAuthenticatedRoute>
    }

])
