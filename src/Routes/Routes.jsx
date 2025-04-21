import { createBrowserRouter } from "react-router";
import Home from "../Pages/Home";
import MainLayout from "../MainLayout/MainLayout";
import MyBooking from "../Pages/MyBooking";
import Blogs from "../Pages/Blogs";
import ErrorPage from "../Pages/ErrorPage";
import DoctorDetails from "../Pages/DoctorDetails";

export const router = createBrowserRouter([
    {
        path: '/',
        Component: MainLayout,
        errorElement: <ErrorPage/>,
        children: [
            {
                path: '/',
                Component: Home,
                hydrateFallbackElement: <p>Loading, Please wait for a while...</p>,
                loader: () => fetch('/doctorsData.json')
            },
            {
                path: '/doctorsDetails/:id',
                Component: DoctorDetails,
                hydrateFallbackElement: <p>Loading, Please wait for a while...</p>,
                loader: () => fetch('/doctorsData.json')
            },
            {
                path: '/myBookings',
                Component: MyBooking
            },
            {
                path: '/blogs',
                Component: Blogs,
                hydrateFallbackElement: <p>Loading, Please wait for a while...</p>,
                loader: () => fetch('/blogsData.json')
            }
        ]
    }
])