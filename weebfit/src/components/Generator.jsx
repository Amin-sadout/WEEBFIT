import React, { useState } from 'react'
import SectionWrapper from './SectionWrapper'
import { SCHEMES, WORKOUTS } from '../utils/swoldier'
import Button from './Button'

function Header(props) {
    const { index, title, description } = props
    return (
        <div className='flex flex-col gap-4'>
            <div className='flex items-center justify-center gap-3'>
                <p className='text-3xl sm:text-4xl md:text-5xl font-extrabold text-[rgba(244,117,33,0.25)]'>{index}</p>
                <h4 className='text-xl sm:text-2xl md:text-3xl font-bold'>{title}</h4>
            </div>
            <p className='text-sm sm:text-base mx-auto text-gray-400'>{description}</p>
        </div>
    )
}

export default function Generator(props) {
    const { muscles, setMuscles, poison, setPoison, goal, setGoal, updateWorkout } = props
    const [showModal, setShowModal] = useState(false)

    function toggleModal() {
        setShowModal(!showModal)
    }

    function updateMuscles(muscleGroup) {
        if (muscles.includes(muscleGroup)) {
            setMuscles(muscles.filter(val => val !== muscleGroup))
            return
        }
        if (muscles.length > 2) return
        if (poison !== 'individual') {
            setMuscles([muscleGroup])
            setShowModal(false)
            return
        }
        setMuscles([...muscles, muscleGroup])
        if (muscles.length === 2) setShowModal(false)
    }

    return (
        <SectionWrapper id={'generate'} header={"power up your training"} title={['It\'s', 'Huge', 'o\'clock']}>
            <Header index={'01'} title={'Choose your discipline'} description={"Select the workout you wish to endure."} />
            <div className='grid grid-cols-2 sm:grid-cols-4 gap-4'>
                {Object.keys(WORKOUTS).map((type, typeIndex) => (
                    <button onClick={() => { setMuscles([]); setPoison(type) }}
                        className={'bg-[#1a1a1a] border duration-200 px-4 py-3 rounded-lg uppercase text-xs tracking-widest font-semibold ' + (type === poison ? 'border-[#F47521] text-[#F47521] bg-[rgba(244,117,33,0.08)]' : 'border-[rgba(244,117,33,0.3)] text-gray-400 hover:border-[#F47521] hover:text-white')}
                        key={typeIndex}>
                        {type.replaceAll('_', " ")}
                    </button>
                ))}
            </div>

            <Header index={'02'} title={'Select your targets'} description={"Choose the muscles judged for annihilation."} />
            <div className='bg-[#1a1a1a] border border-[rgba(244,117,33,0.4)] rounded-lg flex flex-col'>
                <button onClick={toggleModal} className='relative p-3 flex items-center justify-center'>
                    <p className='capitalize text-sm text-gray-400'>{muscles.length === 0 ? 'Select muscle groups' : muscles.join(' & ')}</p>
                    <i className="fa-solid absolute right-3 top-1/2 -translate-y-1/2 fa-caret-down text-[#F47521]"></i>
                </button>
                {showModal && (
                    <div className='flex flex-col px-3 pb-3'>
                        {(poison === 'individual' ? WORKOUTS[poison] : Object.keys(WORKOUTS[poison])).map((muscleGroup, muscleGroupIndex) => (
                            <button onClick={() => updateMuscles(muscleGroup)} key={muscleGroupIndex}
                                className={'py-1 uppercase text-xs tracking-widest duration-200 ' + (muscles.includes(muscleGroup) ? 'text-[#F47521]' : 'text-gray-500 hover:text-white')}>
                                {muscleGroup.replaceAll('_', ' ')}
                            </button>
                        ))}
                    </div>
                )}
            </div>

            <Header index={'03'} title={'Unlock your power level'} description={"Select your ultimate objective."} />
            <div className='grid grid-cols-1 sm:grid-cols-3 gap-4'>
                {Object.keys(SCHEMES).map((scheme, schemeIndex) => (
                    <button onClick={() => setGoal(scheme)}
                        className={'bg-[#1a1a1a] border duration-200 py-3 rounded-lg px-4 uppercase text-xs tracking-widest font-semibold ' + (scheme === goal ? 'border-[#F47521] text-[#F47521] bg-[rgba(244,117,33,0.08)]' : 'border-[rgba(244,117,33,0.3)] text-gray-400 hover:border-[#F47521] hover:text-white')}
                        key={schemeIndex}>
                        {scheme.replaceAll('_', " ")}
                    </button>
                ))}
            </div>
            <Button func={updateWorkout} text={"Formulate"} />
        </SectionWrapper>
    )
}