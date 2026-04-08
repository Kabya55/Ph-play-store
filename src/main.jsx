import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { ToastContainer } from "react-toastify";

import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import RootLayout from "./layout/RootLayout";
import HomePage from "./pages/homePage/HomePage";
import AppsPage from "./pages/appsPage/AppsPage";
import ErorPage from "./pages/erorPage/ErorPage";
import InstallationPage from "./pages/installationPage/InstallationPage";
import DashboardPage from "./pages/dashboardPage/DashboardPage";
import AppDetails from "./pages/appDetails/AppDetails";
import InastalledAppProvider from "./context/InastalledAppProvider";

const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout></RootLayout>,
    children: [
      {
        path: "/",
        element: <HomePage></HomePage>,
      },
      {
        path: "/apps",
        element: <AppsPage></AppsPage>,
      },
      {
        path: "/apps/:id",
        element: <AppDetails />,
      },
      {
        path: "/installationPage",
        element: <InstallationPage></InstallationPage>,
      },
      {
        path: "/dashboardPage",
        element: <DashboardPage></DashboardPage>,
      },
    ],
    errorElement: <ErorPage></ErorPage>,
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <InastalledAppProvider>
      <RouterProvider router={router} />,
    </InastalledAppProvider>
    <ToastContainer />
  </StrictMode>,
);
