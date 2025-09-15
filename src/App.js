import {useEffect, useReducer} from "react";
import "./App.css"
import {todoReducer} from "./reducers/TodoReducer";
import {TodoContext as TodoContext1} from "./contexts/TodoContext";
import {createBrowserRouter, NavLink, Outlet, RouterProvider} from "react-router";
import {ErrorPage} from "./pages/ErrorPage";
import {HomePage} from "./pages/HomePage";
import {DoneListPage} from "./pages/DoneListPage";
import {AboutUsPage} from "./pages/AboutUsPage";
import axios from "axios";

function DefaultLayout() {
    return <div className="nav-container">
        <header>
            <nav>
                <ul>
                    <li><NavLink to={"/"}>Home</NavLink></li>
                    <li><NavLink to={"done"}>Done</NavLink></li>
                    <li><NavLink to={"about"}>About us</NavLink></li>
                </ul>
            </nav>
        </header>
        <main>
            <Outlet/>
        </main>
    </div>
}

const routes = createBrowserRouter([
    {
        path: "/",
        element: <DefaultLayout/>,
        errorElement: <ErrorPage/>,
        children: [
            {
                path: "/",
                element: <HomePage/>
            },
            {
                path: "/done",
                element: <DoneListPage/>
            },
            {
                path: "/about",
                element: <AboutUsPage/>
            }
        ]
    }
]);

const api = axios.create({
    baseURL: 'https://68c7ac8f5d8d9f51473287cb.mockapi.io',
    headers: {'Content-Type': 'application/json'},
    timeout: 10_000
})

function App() {
    const [state, dispatch] = useReducer(todoReducer, []);
    useEffect(() => {
        api.get("/todos")
            .then(response => response.data)
            .then(todos => dispatch({type: "LOAD_TODOS", payload: todos}))
    }, [])
    return (
        <div>
            <TodoContext1 value={{state, dispatch}}>
                <RouterProvider router={routes}/>
            </TodoContext1>
        </div>
    );
}

export default App;