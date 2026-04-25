import React from 'react'

export default function SectionWrapper(props) {
    const { children, header, title, id } = props
    return (
        <section id={id} className='min-h-screen flex flex-col gap-10'>
            <div className='bg-[#0f0f0f] border-b border-[rgba(244,117,33,0.2)] py-10 flex flex-col gap-2 justify-center items-center p-4'>
                <p className='uppercase tracking-widest text-xs text-[#F47521] font-medium'>{header}</p>
                <h2 className='font-extrabold text-3xl sm:text-4xl md:text-5xl lg:text-6xl'>{title[0]} <span className='uppercase text-[#F47521]'>{title[1]}</span> {title[2]}</h2>
            </div>
            <div className='max-w-[800px] w-full flex flex-col mx-auto gap-10 p-4'>
                {children}
            </div>
        </section>
    )
}