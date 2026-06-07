import React from 'react'

const Footer = () => {
    return (
        <div className='flex items-center justify-between gap-4 py-3 mt-20 border-t'>
            <h1 className='text-xl font-bold'>Imagify</h1>
            <p className='flex-1 border-l border-gray-400 pl-4 text-sm text-gray-500'>
                Copyright @Imagify | All rights reserved.
            </p>
            <div className='flex gap-2.5'>
                <span className='cursor-pointer'>📘</span>
                <span className='cursor-pointer'>🐦</span>
                <span className='cursor-pointer'>📸</span>
            </div>
        </div>
    )
}

export default Footer