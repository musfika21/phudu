import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Outlet } from 'react-router';

const MainLayout = () => {
    return (
        <div>
            <Navbar />
            <div className='min-h-[calc(100vh-350px)] bg-[#1e1e1e15]'>
                <div className='max-w-11/12 mx-auto px-8 md:px-12 lg:px-16 xl:px-24'>
                    <Outlet className=''></Outlet>
                </div>
            </div>
            <Footer />
        </div>
    );
};

export default MainLayout;