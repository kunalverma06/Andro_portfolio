import { useGSAP } from '@gsap/react';
import React, { useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from '../components/Register.jsx';
const Page3 = () => {
    const [Y_value, SetY_value] = useState(0);
    const hoverTextRef = useRef(null);
  
        
        
    // gsap.registerPlugin(ScrollTrigger);ḍ

    useGSAP(() => {
        gsap.utils.toArray('.scrollText').forEach((element) => {
            gsap.to(element, {
         color: '#fff', // change text color to white
         duration: 0.9,
            scrollTrigger: {
                trigger: element,
                toggleActions: 'play none none reverse',
                start: 'top 90%',
                end: 'top 30%',
             
                scrub: 2,
        }
    })
    })}
    , [Y_value]);


    return(
        
            <div className="p-2 bg-white w-full h-[20rem]  mt-10 shadow-2xl   ">
                <div className="bg-[url('/Page4.avif')] rounded-2xl bg-cover  flex justify-between overflow-x-hidden ">
                <div
        
                 className="w-[25rem] flex items-center justify-center "
                >
                    <div ref={hoverTextRef} className="w-[20rem]    rounded-3xl p-5 text-gray-800
                    ">
                        <h1 className='scrollText text-[30vh] w-[20rem]  leading-[30vh] font-[anzo3]'>[ MINIMAL ]</h1>
                       <h3 className='scrollText text-center  mb-2  text-sm font-[anzo1]'>EFFORTLESS | BOLD | ICONIC</h3> 
                       <h3 className='scrollText text-sm  font-[anzo1] text-[3vh] flex justify-center'>Minimalism isn’t emptiness - it’s precision.</h3> 
                       <h3 className='scrollText text-sm font-[anzo1] text-[3vh] flex justify-center'>Every line, every space, every interaction</h3> 
                       <h3 className='scrollText text-sm font-[anzo1] text-[3vh] flex justify-center'>is intentional. The brands that lead the</h3> 
                       <h3 className='scrollText text-sm font-[anzo1] text-[3vh] flex justify-center'>world aren’t cluttered with excess -</h3> 
                       <h3 className='scrollText text-sm font-[anzo1] text-[3vh] flex justify-center'>they radiate confidence through clarity.</h3> 
                       
                    </div>
                </div>
                <div className='  flex justify-end w-screen'>
                    <img src="Phone.avif" alt="" className="w-[22rem] mt-10 translate-x-[4rem]" />
                </div>
                </div>

           
            </div>

        
    )
}

export default Page3;