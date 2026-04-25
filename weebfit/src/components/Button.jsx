import React from 'react'

export default function Button(props) {
    const { text, func } = props
    return (
        <button onClick={func} className='px-8 mx-auto py-4 rounded-md border-2 bg-transparent border-[#F47521] text-white uppercase tracking-widest text-xs font-bold orangeShadow duration-200'>
            {text}
        </button>
    )
}