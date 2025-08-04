import { useEffect } from "react";
import { UseAuthStore } from "../store/auth.store"

export const LoginPage = () => {
    const authStatus = UseAuthStore(state => state.status);
    const user = UseAuthStore(state => state.user);
    const login = UseAuthStore(state => state.login);
    const logout = UseAuthStore(state => state.logout);

    useEffect(() => {
        setTimeout(() => {
            logout();
        }, 1500);
    }, []);

    if ( authStatus === 'checking') {
        return <h3>Loading..</h3>
    }

    return (
        <>
            <h3>Login Page</h3>
            {
                (authStatus === 'authenticated')
                ? <div>Autenticado como: {JSON.stringify(user?.name, null, 2)}</div>
                : <div>No Autenticado</div>
            }
            {
                (authStatus === 'authenticated')
                ? <button onClick={ () => logout() }>Logout</button>
                : <button onClick={ () => login('correo@correo.com', 'John') }>Login</button>
            }
        </>
    )
}