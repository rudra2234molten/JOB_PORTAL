import { createBrowserRouter } from "react-router-dom";
import App from "../../App";
import Home from "../Pages/Home";
import Jobs from "../Pages/Jobs";
import ContactUs from "../Pages/ContactUs";
import About from "../Pages/About";
import SignUp from "../Auth/SignUp";
import SignIn from "../Auth/SignIn";
import Browse from "../Pages/Browse";

export const routes = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      {
        index: true,
        element: <Home />
      },
      {
        path: '/jobs',
        element: <Jobs />
      },
      {
        path: '/browse',
        element: <Browse />
      },
      {
        path: '/contact-us',
        element: <ContactUs />
      },
      {
        path: '/about',
        element: <About />
      },
      {
        path: '/signup',
        element: <SignUp />
      },
      {
        path: '/signin',
        element: <SignIn />
      },
    ]
  }
])