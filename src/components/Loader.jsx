import React from 'react';

const Loader = () => {
    return (
        <div className='h-screen w-full absolute left-0 top-0 z-[456413] bg-blue-400 flex justify-center items-center'>
            <h1 className='text-4xlbold text-red-600'>Loading...</h1>
        </div>
    );
};

export default Loader;