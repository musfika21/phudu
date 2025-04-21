import React from 'react';
import { SlCalender } from "react-icons/sl";

const Blog = ({ blog }) => {

    // console.log(blog)
    const {  question, answer, addedDate } = blog;

    return (
        <div className='bg-white my-4 py-6 px-7 rounded-2xl hover:shadow-xl hover:border border-blue-300'>
            <h1 className='text-2xl font-bold'>{question}</h1>
            <div className='border  border-dashed border-[#0F0F0F33] my-3'></div>
            <p className='text-blue-600'>Answer:</p>
            <p className='text-[#0F0F0FAA]'>{answer}</p>
            <div className='border  border-dashed border-[#0F0F0F33] my-3'></div>
            <div className='flex items-center gap-3 text-[#0F0F0F99] font-medium'>
                <SlCalender/>
                <p>{addedDate}</p>
            </div>
        </div>
    );
};

export default Blog;