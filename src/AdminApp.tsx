import { RouterProvider } from "react-router"
import { routerApp } from "./router/RouterApp"

export const AdminApp = () => {
  return (
    <>
    <RouterProvider router={routerApp} />
    </>
  )
}
