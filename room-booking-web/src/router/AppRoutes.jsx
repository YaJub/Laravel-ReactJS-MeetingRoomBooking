import { Routes, Route, Navigate, createBrowserRouter } from "react-router-dom";
import UserView from "../pages/admin/user/UserView";
import RoomView from "../pages/admin/room/RoomView";
import Login from "../pages/LoginForm";
import Register from "../pages/Register";
import Header from "../component/Layout/Header";
import CreateUser from "../pages/admin/user/CreateUser";
import Booking from "../pages/Booking";
import Rooms from "../pages/Rooms";
import EditUser from "../pages/admin/user/EditUser";
import AdminLayout from "../component/Layout/AdminLayout";
import PrivateRoute from "../services/PrivateRoute";
import NotFoundPage from "../component/Layout/NotFoundPage";


const AppRoutes = createBrowserRouter([
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/register",
    element: <Register />,
  },
  {
    path: '*', 
    element: <NotFoundPage />
  },
  {
    element: <PrivateRoute />,
    children: [
      {
        path: "/",
        element: <Header />,
        children: [
          { path: "booking", element: <Booking /> },
          { path: "rooms", element: <Rooms /> },
        ],
      },
      {
        path: '/admin',
        element: <AdminLayout />,
        children: [
          { path: 'rooms', element: <RoomView /> },
          { path: 'users', element: <UserView /> },
          { path: 'users/create', element: <CreateUser /> },
          { path: 'users/edit/:id', element: <EditUser /> },

        ],
      }
    ]
  },
  {
    path: '/admin/rooms',
    element: <RoomView />
  },
]);

export default AppRoutes;
