import { useAuthStore } from "../../auth/store/auth.store"
import type { PropsWithChildren } from "react";
import { Navigate } from "react-router";

export const AuthenticatedRoute = ({children}:PropsWithChildren) => {
    const {isAuthenticated} = useAuthStore()
    if(isAuthenticated === false) return <Navigate to='/login' />
    return children
}
export const NotAuthenticatedRoute = ({children}:PropsWithChildren) => {
    const {isAuthenticated} = useAuthStore()
    if(isAuthenticated === true) return <Navigate to='/' />
    return children
}

