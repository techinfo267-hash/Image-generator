import React from 'react'

const stepsData = [
    {
        title: 'Describe Your Vision',
        description: 'Type a phrase, sentence, or paragraph that describes the image you want to create.',
        icon: '📝'
    },
    {
        title: 'Watch the Magic',
        description: 'Our AI-powered engine will transform your text into a high-quality, unique image in seconds.',
        icon: '⚡'
    },
    {
        title: 'Download & Share',
        description: 'Instantly download your creation or share it with the world directly from our platform.',
        icon: '🎨'
    },
]

const Steps = () => {
    return (
        <div className='flex flex-col items-center justify-center my-32'>
            <h1 className='text-3xl sm:text-4xl font-semibold mb-2'>How it works</h1>
            <p className='text-lg text-gray-600 mb-8'>Transform Words Into Stunning Images</p>

            <div className='space-y-4 w-full max-w-3xl text-sm'>
                {stepsData.map((item, index) => (
                    <div key={index}
                        className='flex items-center gap-5 p-5 px-8 bg-white/20 shadow-md border cursor-pointer hover:scale-[1.02] transition-all duration-300 rounded-lg'>
                        <span className='text-4xl'>{item.icon}</span>
                        <div>
                            <h2 className='text-xl font-medium'>{item.title}</h2>
                            <p className='text-gray-500'>{item.description}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default Steps