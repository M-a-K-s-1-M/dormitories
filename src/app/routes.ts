import { createBrowserRouter } from "react-router";
import { Layout } from "./components/Layout";
import { Home } from "./pages/Home";
import { Dormitories } from "./pages/Dormitories";
import { DormitoryDetail } from "./pages/DormitoryDetail";
import { Profile } from "./pages/Profile";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: Home },
      { path: "dormitories", Component: Dormitories },
      { path: "dormitories/:id", Component: DormitoryDetail },
      { path: "profile", Component: Profile },
    ],
  },
]);
