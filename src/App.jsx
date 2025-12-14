import { useRoutes } from "react-router";
import "./App.css";
import ShowCreators from "./pages/ShowCreators.jsx";
import ViewCreator from "./pages/ViewCreator.jsx";
import EditCreator from "./pages/EditCreator.jsx";
import AddCreator from "./pages/AddCreator.jsx";

function App() {
  let routes = useRoutes([
    { path: "/", element: <ShowCreators /> },
    { path: "/view", element: <ViewCreator /> },
    { path: "/edit", element: <EditCreator /> },
    { path: "/new", element: <AddCreator /> },
  ]);
  return routes;
}

export default App;
