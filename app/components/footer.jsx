import React from 'react'
import { Phone,Mail } from "lucide-react";


export default function Footer() {
  return (
    <div className='bg-slate-300 py-10 pb-16 md:pb-5'>
        <div className='md:px-16 md:py-8 md:grid md:grid-cols-3 gap-5'>
            <div className='w-[300px] flex flex-col gap-2 mx-auto'>
                <a 
                    href='/'
                className='font-script text-2xl xs:text-3xl sm:text-4xl md:text-5xl text-foreground hover:text-primary transition-colors'>
                    HMF
                </a>
                <p>
                    Hye there, I'm HMF, a passionate UI/UX designer with a knack for crafting intuitive and visually stunning interfaces.
                </p>
            </div>
            {/** border */}
            <div className='w-[400px] rounded-2xl mx-auto block md:hidden border-2 border-gray-500  mt-5 mb-5'></div>
            {/** About */}
            <div className='mx-auto w-fit'>
                <h1 className='text-xl font-semibold'>Content</h1>
                <ui className='flex gap-4 md:flex-col md:gap-2 mt-2'>
                    <a 
                    href='/'
                    className='cursor-pointer  md:text-slate-600 hover:text-slate-900'>About</a>
                    <a 
                    href='#progress'
                    className='cursor-pointer text-slate-600 hover:text-slate-900'>Progress</a>
                    <a 
                    href='#experience'
                    className='cursor-pointer text-slate-600 hover:text-slate-900'>Experience</a>
                    <a 
                    href='#contact'
                    className='cursor-pointer text-slate-600 hover:text-slate-900'>Contact</a>
                </ui>
            </div>
            {/** border */}
             <div className='w-[400px] rounded-2xl mx-auto block md:hidden border-2 border-gray-500  mt-5 mb-5'></div>
            {/** Contact */}
            <div className='mx-auto w-fit'>
                <h1 className='font-semibold text-xl px-3 md:px-3'>Contact</h1>
                 <div className="px-3 py-2 text-sm group text-muted-foreground flex gap-2 items-center">
                <div className=" flex items-center ">
            <div className="flex items-center gap-2 group-hover:scale-110  transition-transform bg-green-700 text-white rounded-full">
              <button className="p-2 cursor-pointer rounded-full bg-primary/10 text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300">
                <Phone size={16} />
              </button>
            </div>
          </div>
                +92 314 0747265
              </div>
              <div className='cursor-pointer '>
                <a 
                href="mailto:kashifmuhammadhamza@gmail.com" 
                className="px-5 flex items-center gap-2 text-blue-600 hover:text-blue-800 transition-colors text-lg  group"
              >
                <Mail className="group-hover:scale-110 transition-transform" />
                kashifmuhammadhamza@gmail.com 
              </a>
              </div>
            </div>
      </div>
    </div>
  )
}
