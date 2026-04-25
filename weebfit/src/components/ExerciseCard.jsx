import React, { useState } from 'react'

export default function ExerciseCard(props) {
    const { exercise, i } = props
    const [setsCompleted, setSetsComplete] = useState(0)

    function handleSetIncrement() {
        setSetsComplete((setsCompleted + 1) % 6)
    }

    return (
        <div className='p-4 rounded-xl flex flex-col gap-4 bg-[#1a1a1a] border border-[rgba(255,255,255,0.06)] border-l-[3px] border-l-[#F47521]'>
            <div className='flex flex-col sm:flex-row sm:items-center gap-x-4'>
                <h4 className='text-3xl hidden sm:inline sm:text-4xl md:text-5xl font-extrabold text-[rgba(244,117,33,0.25)]'>
                    0{i + 1}
                </h4>
                <h2 className='capitalize whitespace-nowrap truncate max-w-full text-lg sm:text-xl md:text-2xl font-bold flex-1 sm:text-center'>{exercise.name.replaceAll("_", " ")}</h2>
                <span className='text-[10px] text-[#F47521] bg-[rgba(244,117,33,0.1)] border border-[rgba(244,117,33,0.3)] px-3 py-1 rounded-full uppercase tracking-widest self-start sm:self-auto'>{exercise.type}</span>
            </div>

            <div className='flex flex-col'>
                <h3 className='text-gray-500 text-xs uppercase tracking-widest'>Muscle Groups</h3>
                <p className='capitalize text-sm mt-1'>{exercise.muscles.join(' & ')}</p>
            </div>

            <div className='text-xs text-gray-500 leading-relaxed'>
                {exercise.description.split('___').map((val, i) => <div key={i}>{val}</div>)}
            </div>

            <div className='grid grid-cols-2 sm:grid-cols-4 gap-2'>
                {['reps', 'rest', 'tempo'].map(info => (
                    <div key={info} className='flex flex-col p-3 rounded-lg bg-[#111] border border-[rgba(255,255,255,0.05)]'>
                        <h3 className='uppercase text-gray-500 text-[9px] tracking-widest mb-1'>{info === 'reps' ? exercise.unit : info}</h3>
                        <p className='font-bold text-sm'>{exercise[info]}</p>
                    </div>
                ))}
                <button onClick={handleSetIncrement} className='flex flex-col p-3 rounded-lg bg-[#111] border border-[rgba(244,117,33,0.3)] hover:border-[#F47521] duration-200'>
                    <h3 className='uppercase text-gray-500 text-[9px] tracking-widest mb-1'>Sets cleared</h3>
                    <p className='font-bold text-sm text-[#F47521]'>{setsCompleted} / 5</p>
                </button>
            </div>
        </div>
    )
}