import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "../components/Register.jsx";

const page2 = () => {

    // gsap.registerPlugin(ScrollTrigger);
   useGSAP(() => {
    gsap.utils.toArray(".scroll_lines").forEach((element) => {
        gsap.from(element, {
       
         rotateX: -70,                      // rotate from front
        opacity: 0,                        // fade in
        // stagger: 1,                      // stagger the animation
        transformOrigin: "70% 70%" ,  // rotate around center
        duration: 1.5,
        scrollTrigger: {
      trigger: element,           // trigger the animation when the element comes into view
      start: "center 90%",
      
        end: "top -270%",                
        // scrub:1             // smooth scrubbing
    }  
  })});
});

    return(
        <div>
            <div className="perspective-container mt-10 ">
                <h1  className="scroll_lines   text-[40vw] font-[anzo3] flex justify-center leading-[78vh]">IMPACTFUL</h1>
                <h1 className="scroll_lines text-[40vw] font-[anzo3] flex justify-center leading-[78vh]">DESIGN</h1>
                <h1 className="scroll_lines text-[40vw] font-[anzo3] flex justify-center leading-[78vh]">IS THE</h1>
                <h1 className="scroll_lines text-[40vw] font-[anzo3] flex justify-center leading-[78vh]">DESIGN</h1>
                <h1 className="scroll_lines text-[40vw] font-[anzo3] flex justify-center leading-[78vh]">THAT</h1>
                <h1 className="scroll_lines text-[40vw] font-[anzo3] flex justify-center leading-[60vh]">WORKS!
                </h1>
                <div className="mt-6 w-screen flex justify-center "><img className=" w-[38rem] mt-3  " src="/Logos.svg" alt="" /></div>
            </div>
        </div>
    )
}
export default page2;