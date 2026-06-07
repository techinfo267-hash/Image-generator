import React, { useContext, useEffect, useState } from 'react'
import { AppContext } from '../context/AppContext'

const Login = () => {
    const [state, setState] = useState('Login')
    const { setShowLogin } = useContext(AppContext)

    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')

    useEffect(() => {
        document.body.style.overflow = 'hidden'
        return () => {
            document.body.style.overflow = 'unset'
        }
    }, [])

    const onSubmitHandler = async (e) => {
        e.preventDefault()
    }

    return (
        <div className='fixed top-0 left-0 right-0 bottom-0 z-10 backdrop-blur-sm bg-black/30 flex justify-center items-center'>
            <form onSubmit={onSubmitHandler}
                className='bg-white shadow-2xl rounded-xl text-slate-500 p-10 flex flex-col gap-4 relative'>

                <h1 className='text-center text-2xl text-neutral-700 font-medium'>
                    {state === 'Login' ? 'Login' : 'Create Account'}
                </h1>
                <p className='text-sm'>Welcome back! Please sign in to continue</p>

                {state !== 'Login' &&
                    <div className='border px-6 py-2 flex items-center gap-2 rounded-full'>
                        <input onChange={e => setName(e.target.value)} value={name}
                            type="text" placeholder='Full Name' required
                            className='outline-none text-sm' />
                    </div>
                }

                <div className='border px-6 py-2 flex items-center gap-2 rounded-full'>
                    <input onChange={e => setEmail(e.target.value)} value={email}
                        type="email" placeholder='Email id' required
                        className='outline-none text-sm' />
                </div>

                <div className='border px-6 py-2 flex items-center gap-2 rounded-full'>
                    <input onChange={e => setPassword(e.target.value)} value={password}
                        type="password" placeholder='Password' required
                        className='outline-none text-sm' />
                </div>

                <button type='submit'
                    className='bg-blue-600 w-full text-white py-2 rounded-full'>
                    {state === 'Login' ? 'Login' : 'Create Account'}
                </button>

                {state === 'Login'
                    ? <p className='mt-5 text-center'>Don't have an account?{' '}
                        <span onClick={() => setState('Sign Up')}
                            className='text-blue-600 cursor-pointer'>Sign up</span>
                    </p>
                    : <p className='mt-5 text-center'>Already have an account?{' '}
                        <span onClick={() => setState('Login')}
                            className='text-blue-600 cursor-pointer'>Login</span>
                    </p>
                }

                <span onClick={() => setShowLogin(false)}
                    className='absolute top-5 right-5 cursor-pointer text-xl'>✕</span>
            </form>
        </div>
    )
}

export default Login