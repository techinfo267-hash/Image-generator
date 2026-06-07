import React, { useContext } from 'react'
import { AppContext } from '../context/AppContext'
import { useNavigate } from 'react-router-dom'

const Header = () => {
    const { user, setShowLogin } = useContext(AppContext)
    const navigate = useNavigate()

    const onClickHandler = () => {
        if (user) {
            navigate('/result')
        } else {
            setShowLogin(true)
        }
    }

    return (
        <div className='flex flex-col justify-center items-center text-center my-20 animate-fadeIn'>

            <div className='text-stone-500 inline-flex text-center gap-2 bg-white px-6 py-1 rounded-full border border-neutral-500 mb-6'>
                <p>Best text to image generator</p>
            </div>

            <h1 className='text-4xl max-w-[300px] sm:text-7xl sm:max-w-[590px] mx-auto mt-10 text-center font-bold text-neutral-700'>
                Turn text to <span className='text-blue-600'>image</span>, in seconds.
            </h1>

            <p className='text-center max-w-xl mx-auto mt-5 text-gray-500'>
                Unleash your creativity with AI. Turn your imagination into visual art in seconds — just type, and watch the magic happen.
            </p>

            <button onClick={onClickHandler}
                className='sm:text-lg text-white bg-black w-auto mt-8 px-12 py-2.5 flex items-center gap-2 rounded-full hover:scale-105 transition-all duration-300'>
                Generate Images
                <span>→</span>
            </button>

            <div className='flex flex-wrap justify-center mt-16 gap-3'>
                {Array(6).fill('').map((_, index) => (
                    <div key={index}
                        className='w-16 sm:w-24 h-16 sm:h-24 rounded bg-gray-200 animate-pulse'>
                    </div>
                ))}
            </div>
            <p className='mt-2 text-neutral-600'>Generated images from imagify</p>
        </div>
    )
}

export default Header