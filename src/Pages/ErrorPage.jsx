import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const ErrorPage = () => {
    return (
        <div>
            <Navbar />
            <div className='min-h-[calc(100vh-350px)]'>
                <h1>Error</h1>
            </div>

            <Footer />
        </div>
    );
};

export default ErrorPage;