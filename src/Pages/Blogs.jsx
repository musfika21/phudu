import React from 'react';
import { useLoaderData } from 'react-router';
import Blog from '../components/Blog';

const Blogs = () => {

    const blogsData = useLoaderData();
    // console.log(blogsData)

    return (
        <>
            <h3 className='text-5xl text-center font-bold mb-5 text-[#0F0F0F] pt-20'>Blogs</h3>
            <p className='text-[#0F0F0F] w-4/5 mx-auto text-center pb-5'>Let's explore some basic concept that will make you a good developer</p>
            <div className='pb-10'>
                {
                    blogsData.map((blog) =>
                        <Blog
                            key={blog.id}
                            blog={blog}
                        />)
                }
            </div>
        </>
    );
};

export default Blogs;