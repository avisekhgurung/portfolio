import React from 'react'
import { Experience } from '../typings'
import ExperienceCard from './ExperienceCard'

type Props={
  experiences:Experience[]
}

const WorkExperience = ({experiences}:Props) => {
  return (
    <div className='h-screen flex flex-col relative 
    overflow-hidden text-left md:flex-row max-w-full px-10 justify-evenly
    mx-auto items-center'>
       <h3 className='absolute top-20  uppercase tracking-[10px] text-gray-500 
    text-2xl'>
        Experience
        </h3>
        <div className='w-full  flex space-x-5 overflow-x-scroll p-10 snap-x 
        snap-mandatory mt-16 md:mt-24 scrollbar-thin scrollbar-track-gray-400/20
        scrollbar-thumb-[#54B435]/80'>
        {experiences.map((experience)=>(
          <ExperienceCard
           key={experience._id}
           experience={experience}
           />
        ))}
        </div>
    </div>
  )
}

export default WorkExperience