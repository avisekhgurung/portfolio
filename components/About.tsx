import { motion } from 'framer-motion'
import React from 'react'
import { urlFor } from '../sanity'
import { PageInfo } from '../typings'


type Props = {
  pageInfo:PageInfo
}

const About = ({pageInfo}:Props) => {
  return (
    <motion.div
    initial={{opacity:0}}
    whileInView={{opacity:1}}
    transition={{duration:1.5}}
    className='flex flex-col relative text-center md:text-left md:flex-row h-screen
    max-w-7xl px-10 justify-evenly mx-auto items-center'>
    <h3 className='absolute top-24 uppercase tracking-[20px] text-gray-500 
    text-2xl'>
        About
        </h3>
        <motion.img 
        initial={{
          x:-200 ,
          opacity:0
        }}
        transition={{
            duration:1.2
        }}
        whileInView={{opacity:1,x:0}}
        viewport={{once:true}}
        src={urlFor(pageInfo?.profilePic).url()}
        alt="about image"
        className='-mb-20 mt-24 md:mb-0 flex-shrink-0 w-36 h-36 rounded-full object-cover md:rounded-lg md:w-64 md:h-95 xl:h-[550px] xl:w-[450px]'
        />
        <div className=' space-y-10 px-0 md:px-10 xl:ml-10'>
            <h4  className='mt-10 text-2xl md:text-4xl font-semibold'>Here is a <span className='underline decoration-[#54B435]/50'>little</span> background</h4>
            <p className='text-base'>
             {pageInfo?.backgroundInformation}
            </p>
        </div>
    </motion.div>
  )
}

export default About