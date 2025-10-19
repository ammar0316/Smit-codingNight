import { useState } from "react";
import "./App.css";
import SignUp from "./authPages/SignUp";
import { Toaster } from "react-hot-toast";
import LogIn from "./authPages/LogIn";
import Uploaded from "./uploadedPage/Uploaded";
import { createBrowserRouter, Outlet, RouterProvider } from "react-router-dom";

import { Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import AddPostForm from "./pages/Test";
import UserDetails from "./pages/userDetails";
import NotFound from "./NotFound/NotFount";
import Footer from "./components/Footer";
import GetUser from "./pages/GetUser";
import UpadateDeleteUser from "./pages/UpadateDeleteUser";
import UpdateDeleteUser from "./pages/UpadateDeleteUser";
import Dashboard from "./pages/Dashboard";
import UploadReports from "./pages/UploadReports";
import Vitals from "./pages/Vitals";
import AiInsight from "./pages/AiInsight";

const ProtectedRoute = ({ children }) => {
  const cookies = document.cookie.split("; ");
  const cookieObj = {};

  cookies.forEach((cookie) => {
    const [key, value] = cookie.split("=");
    cookieObj[key] = decodeURIComponent(value);
  });
  const hasToken = cookieObj.token;

  if (!hasToken) {
    return <Navigate to="/logIn" replace />;
  }

  return children;
};
// LayOut for protected route
const LayOut = () => {
  return (
    <div className="h-screen gap-y10 text-center">
      <Navbar />
      <Outlet />
      {/* <Footer/> */}
    </div>
  );
};

function App() {
  const pathDirction = createBrowserRouter([
    {
      path: "/",
      element: (
        <ProtectedRoute>
          <LayOut />
        </ProtectedRoute>
      ),
      children: [
        {
          path: "/",
          element:<Dashboard/>,
        },
        {
          path : "/upload-reports",
          element : <UploadReports/>
        },
        {
          path : "/vitals",
          element : <Vitals/>
        },
        {
          path : "/ai-insight",
          element : <AiInsight/>
        }
        ,
        {
          path: "/add",
          element: <AddPostForm/>,
        },
        {
          path : "/userDetails",
          element : <UserDetails/>
        },{
          path : "/getuser",
          element : <GetUser/>
        },{
          path : "/addPost",
          element : <Uploaded/>
        },
        {
          path : "/updateanddelte",
          Component : <UpdateDeleteUser/>
        }
      ],
    },

    {
      path: "/signUp",
      element: <SignUp />,
    },
    {
      path: "/logIn",
      element: <LogIn />,
    },{
      path : "*",
      element :<NotFound/>
    },
    {
      path : "/update",
      element : <UpadateDeleteUser/>
    }
  ]);

  return (
    <>
      <RouterProvider router={pathDirction} />
      <Toaster />
    </>
  );
}

export default App;
