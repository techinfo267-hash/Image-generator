import React, { useContext } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { AppContext } from '../context/AppContext'

const Navbar = () => {
    const { user, setShowLogin, logout, credit } = useContext(AppContext)
    const navigate = useNavigate()

    return (
        <div className='flex items-center justify-between py-4'>
            <Link to='/'>
                <h1 className='text-2xl font-bold text-gray-800'>Imagify</h1>
            </Link>

            <div>
                {user
                    ? <div className='flex items-center gap-2 sm:gap-3'>
                        <button onClick={() => navigate('/buy')}
                            className='flex items-center gap-2 bg-blue-100 px-4 sm:px-6 py-1.5 sm:py-3 rounded-full hover:scale-105 transition-all duration-700'>
                            <span className='text-gray-600 text-sm'>Credits left : {credit}</span>
                        </button>
                        <p className='text-gray-600 max-sm:hidden pl-4'>Hi, {user.name}</p>
                        <div className='relative group'>
                            <div className='w-10 h-10 flex justify-center items-center rounded-full bg-blue-600 cursor-pointer'>
                                <span className='text-white font-bold'>{user.name[0]}</span>
                            </div>
                            <div className='absolute hidden group-hover:block top-0 right-0 z-10 text-black rounded pt-12'>
                                <ul className='list-none m-0 p-2 bg-white rounded-md border text-sm'>
                                    <li onClick={logout}
                                        className='py-1 px-2 cursor-pointer pr-10'>Logout</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                    : <div className='flex items-center gap-2 sm:gap-5'>
                        <p onClick={() => navigate('/buy')}
                            className='cursor-pointer'>Pricing</p>
                        <button onClick={() => setShowLogin(true)}
                            className='bg-zinc-800 text-white px-7 py-2 sm:px-10 text-sm rounded-full'>
                            Login
                        </button>
                    </div>
                }
            </div>
        </div>
    )
}

export default Navbar