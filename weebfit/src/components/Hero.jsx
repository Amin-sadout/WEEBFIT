import React from 'react'
import Button from './Button'

export default function Hero() {
    return (
        <div className='min-h-screen flex flex-col gap-10 items-center justify-center text-center max-w-[800px] w-full mx-auto p-4'>
            <div className='flex flex-col gap-4'>
                <p className='uppercase tracking-widest text-sm text-[#F47521] font-medium'>Your training arc begins with</p>
                <h1 className='uppercase font-extrabold text-4xl sm:text-5xl md:text-6xl lg:text-7xl'>Weeb<span className='text-[#F47521]'>Fit</span></h1>
            </div>
            <p className='text-sm md:text-base font-light'>I hereby acknowledge that I may be <span className='text-[#F47521] font-medium'>reincarnated with cheat stats</span> and accept all risks of becoming the local <span className='text-[#F47521] font-medium'>gym arc protagonist</span>, afflicted with severe delusions of glow-up, unable to fit through doors after my training arc completes.</p>
            <Button func={() => { window.location.href = '#generate' }} text={"Begin Training Arc"} />
        </div>
    )
}