import React, { useContext } from 'react'
import { AppContext } from '../context/AppContext'

const plans = [
    { id: 'Basic', price: 10, credits: 100, desc: 'Best for personal use.' },
    { id: 'Advanced', price: 50, credits: 500, desc: 'Best for business use.' },
    { id: 'Business', price: 250, credits: 5000, desc: 'Best for enterprise use.' },
]

const BuyCredit = () => {
    const { user, setShowLogin } = useContext(AppContext)

    return (
        <div className='min-h-[80vh] text-center pt-14 mb-10'>
            <h1 className='text-3xl font-semibold mb-6 sm:mb-10'>Choose your plan</h1>
            <div className='flex flex-wrap justify-center gap-6 text-left'>
                {plans.map((item, index) => (
                    <div key={index}
                        className='bg-white drop-shadow-sm border rounded-lg py-12 px-8 text-gray-600 hover:scale-105 transition-all duration-500'>
                        <p className='mt-3 font-semibold text-xl'>{item.id}</p>
                        <p className='text-sm'>{item.desc}</p>
                        <p className='mt-6'>
                            <span className='text-3xl font-medium'>${item.price} </span>
                            / {item.credits} credits
                        </p>
                        <button
                            className='w-full bg-gray-800 text-white mt-8 text-sm rounded-md py-2.5 min-w-52'>
                            {user ? 'Purchase' : 'Get Started'}
                        </button>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default BuyCredit