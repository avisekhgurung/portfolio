import React from 'react'
import {PhoneIcon, MapPinIcon, EnvelopeIcon } from "@heroicons/react/24/solid"
import {useForm, SubmitHandler} from "react-hook-form"

type Input = {
    name:string;
    email:string;
    subject:string;
    message:string;
}

type Props = {}

const ContactMe = (props: Props) => {
    const {register, handleSubmit,reset} = useForm<Input>()
    const onSubmit:SubmitHandler<Input> = data => {
        window.location.href= `emailto:avisekhgurung099@gmail.com?subject=${data.subject}&body=Hi,my name is ${data.name} : ${data.message} (${data.email})`
        reset({
            name: '',
            email: '',
            subject:'',
            message:''
          })
    }

  return (
    <div className='h-screen flex flex-col relative text-center md:text-left md:flex-row
    max-w-7xl px-10 justify-evenly mx-auto items-center'>
           <h3 className='absolute top-20 uppercase tracking-[20px] text-gray-500 
    text-2xl'>
        Contact
        </h3>
        <div className='mt-28 flex flex-col space-y-2 md:space-y-5'>
            <h4 className='text-lg md:text-4xl font-semibold text-center'>
                I have got just what you need {" "}
                <span className='decoration-[#54B435]/50 underline'>
                    Lets Talk
                </span>
            </h4>
            <div className='space-y-3'>
                {/* <div className='flex items-center space-x-2 md:space-x-5 justify-center'>
                <PhoneIcon className='text-[#54B435] w-5 h-5 md:h-7 md:w-7 animate-pulse'/>
                <p className='md:text-2xl'>+918617804191</p>
                </div> */}
                {/* <div className='flex items-center space-x-2 md:space-x-5 justify-center'>
                <EnvelopeIcon className='text-[#54B435] w-5 h-5 md:h-7 md:w-7  animate-pulse'/>
                <p className='md:text-2xl'>avisekhgurung099@gmail.com</p>
                </div> */}
                <div className='flex items-center space-x-5 justify-center'>
                <MapPinIcon className='text-[#54B435] w-5 h-5 md:h-7 md:w-7  animate-pulse'/>
                <p className='md:text-2xl'>Darjeeling, West Bengal,  India</p>
                </div>
            </div>
            <form onSubmit={handleSubmit(onSubmit)} style={{marginTop:'2rem'}} className=' flex flex-col space-y-2 w-80 mx-auto'>
               
                <input {...register('name')} placeholder='Name' className='contactInput'  type="text" />
              
            
                <input {...register('email')} type="email" placeholder="Email" className='contactInput'  />
                <input {...register('subject')} placeholder='Subject' className='contactInput' type="text" />

                <textarea {...register('message')} placeholder='message' className='contactInput' />
                <button
                type="submit"
                className='bg-[#54B435]  md:mr-0 py-5 px-10 rounded-md text-black
                font-bold text-lg'
                >Submit</button>
            </form>
        </div>
        
    </div>
  )
}

export default ContactMe