import { useRoutes } from "react-router";
import "./App.css";
import ShowCreators from "./pages/ShowCreators.jsx";
import ViewCreator from "./pages/ViewCreator.jsx";
import EditCreator from "./pages/EditCreator.jsx";
import AddCreator from "./pages/AddCreator.jsx";
import HomePage from "./pages/HomePage.jsx";

function App() {
  let routes = useRoutes([
    { path: "/", element: <HomePage /> },
    { path: "/all", element: <ShowCreators /> },
    { path: "/creator/:id", element: <ViewCreator /> },
    { path: "/edit/:id", element: <EditCreator /> },
    { path: "/new", element: <AddCreator /> },
  ]);
  return routes;
}

export default App;
