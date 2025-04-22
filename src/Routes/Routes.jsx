import { createBrowserRouter } from "react-router";
import Home from "../Pages/Home";
import MainLayout from "../MainLayout/MainLayout";
import MyBooking from "../Pages/MyBooking";
import Blogs from "../Pages/Blogs";
import ErrorPage from "../Pages/ErrorPage";
import DoctorDetails from "../Pages/DoctorDetails";
import ErrorDoctor from "../Pages/ErrorDoctor";

export const router = createBrowserRouter([
    {
        path: '/',
        Component: MainLayout,
        errorElement: <ErrorPage />,
        children: [
            {
                path: '/',
                Component: Home,
                hydrateFallbackElement: <span className="loading loading-bars loading-xl"></span>,
                loader: () => fetch('/doctorsData.json')
            },
            {
                path: '/doctorsDetails/:id',
                Component: DoctorDetails,
                errorElement: <ErrorDoctor/>,
                hydrateFallbackElement: <span className="loading loading-bars loading-xl"></span>,
                loader: () => fetch('/doctorsData.json')
            },
            {
                path: '/myBookings',
                Component: MyBooking,
                hydrateFallbackElement: <span className="loading loading-bars loading-xl"></span>,
                loader: () => fetch('/doctorsData.json')
            },
            {
                path: '/blogs',
                Component: Blogs,
                hydrateFallbackElement: <span className="loading loading-bars loading-xl"></span>,
                loader: () => fetch('/blogsData.json')
            }
            
        ]
    },
    {
        path: '/contactUs',
        Component: ErrorPage,
    }
])