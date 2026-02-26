import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import App from "./App.tsx";
import { AttendanceProvider } from "./context/AttendanceContext";
import "./index.css";
import { CreateAttribute } from "./pages/CreateAttribute/CreateAttribute.tsx";

const pathname = window.location.pathname;
const knownRoutes = ["/configs"];
let basename = pathname;

for (const route of knownRoutes) {
  if (pathname.endsWith(route)) {
    basename = pathname.replace(route, "");
    break;
  }
}

export const hostpath = basename.endsWith("/") ? basename : basename + "/";

const router = createBrowserRouter(
  [
    {
      path: "/",
      element: <App></App>,
      errorElement: <h1>Not Found Error</h1>,
    },
    {
      path: "/create-attribute",
      element: <CreateAttribute />,
      errorElement: <h1>Not Found Error</h1>,
    },
  ],
  { basename },
);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <AttendanceProvider>
      <RouterProvider router={router}></RouterProvider>
    </AttendanceProvider>
  </StrictMode>,
);
