import {useEffect, useReducer} from "react";
import "./App.css"
import {todoReducer} from "./reducers/TodoReducer";
import {TodoContext as TodoContext1} from "./contexts/TodoContext";
import {createBrowserRouter, RouterProvider} from "react-router";
import {ErrorPage} from "./pages/ErrorPage";
import {HomePage} from "./pages/HomePage";
import {DoneListPage} from "./pages/DoneListPage";
import {AboutUsPage} from "./pages/AboutUsPage";
import {TodoDetailPage} from "./pages/TodoDetailPage";
import {useTodoService} from "./useTodoService";
import {DefaultLayout} from "./layouts/DefaultLayout";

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
            },
            {
                path:"/todos/:id",
                element:<TodoDetailPage/>
            }
        ]
    }
]);

function App() {
    const [state, dispatch] = useReducer(todoReducer, []);
    const {loadTodos} = useTodoService();
    useEffect(() => {
        loadTodos()
            .then(todos => dispatch({type: "LOAD_TODOS", payload: todos}))
    }, [dispatch])
    return (
        <div>
            <TodoContext1 value={{state, dispatch}}>
                <RouterProvider router={routes}/>
            </TodoContext1>
        </div>
    );
}

export default App;