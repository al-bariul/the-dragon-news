import { createBrowserRouter } from "react-router";
import HomeLayout from "../layouts/HomeLayout";
import Home from "../pages/Home";
import CategoryNews from "../pages/CategoryNews";
import Login from "../pages/Login";
import Register from "../pages/Register";
import AuthLayout from "../layouts/AuthLayout";
import NewsDetails from "../pages/NewsDetails";
import PrivateRoute from "../../src/provider/PrivateRoute";
import Loading from "../pages/Loading";

const router = createBrowserRouter([
  {
    path: "/",
    element: <HomeLayout></HomeLayout>,
    children: [
      {
        // I can use true or ""
        path: "",
        element: <Home></Home>,
      },
      {
        // dynamic routing
        path: "/category/:id",
        element: <CategoryNews></CategoryNews>,
        loader: () => fetch("/news.json"),
        hydrateFallbackElement: <Loading></Loading>,
      },
    ],
  },
  {
    path: "/auth",
    element: <AuthLayout></AuthLayout>,
    children: [
      {
        path: "/auth/login",
        element: <Login></Login>,
      },
      {
        path: "/auth/register",
        element: <Register></Register>,
      },
    ],
  },
  {
    path: "/news-details/:id",
    element: (
      <PrivateRoute>
        <NewsDetails></NewsDetails>
      </PrivateRoute>
    ),
    loader: () => fetch("/news.json"),
    hydrateFallbackElement: <Loading></Loading>,
  },
  {
    // "বাকি সব কিছু" বা Catch-all Route বোঝায়
    /**
     * যখন কোনো ইউজার ওয়েবসাইটে এমন কোনো লিঙ্কে প্রবেশ করে যা  ডিফাইন করা অন্য কোনো রাউটের (যেমন: /auth, /news) সাথে মিলছে না, তখন এই * (Asterisk) রাউটটি কাজ করে।
     */
    path: "/*",
    element: <div>Error</div>,
  },
]);

export default router;
