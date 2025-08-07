import { useGSAP } from "@gsap/react";
import Page1Bottom from "../components/page1bottom";
import TiltedText from "../components/TiltedText";
import gsap from "gsap";
import { useRef, useState } from "react";
const Page1 =()=>{
    const tiltRef = useRef(null);
    const [X_value , SetValueX]= useState(0)
    const [Y_value , SetValueY]= useState(0)

    const mouseMoving = (e) => {
        if (tiltRef.current) {
            const rect = tiltRef.current.getBoundingClientRect();
            const X_value =(e.clientX- rect.x- (rect.width/2 ))/70;
            SetValueX(X_value);
             const Y_value = -(e.clientY - rect.y - (rect.height/2))/10;
            SetValueY(Y_value);
        }
    } 

    useGSAP(function() {
        gsap.to(tiltRef.current, {
            rotationX: Y_value,
            rotationY: X_value,
            transformPerspective: 800,
            ease: "power1.out",
                duration: 1.2   })
    }, [X_value, Y_value]);
    return(
        <div onMouseMove={(e)=>{
            mouseMoving(e);
        }} className=" h-screen  p-3 bg-white ">
            <div id="page1" className="bg-[url('/Background.avif')] bg-cover h-full w-full rounded-[40px] shadow-lg shadow-gray-500 p-8">
                <img className="w-[4rem] " src="/logo.svg"></img>
                <TiltedText tilt={tiltRef}  />
                <Page1Bottom />
            </div>

        </div>
    )
}

export default Page1;