const TiltedText = (props) => {
    return(
       <div  ref={props.tilt} id="tiltdiv" className="text-white mt-20 w-[40rem] ml-2" >
            <h1 className="text-[4.3vw]  font-[anzo1] leading-[4vw]">I AM <span className="  text-black">DARK MODE</span>™</h1>
            <h1 className="text-[8vw] font-[anzo2]  leading-[7vw]">DESIGNER</h1>
            <h1 className="text-[4.2vw] font-[anzo1] leading-[4vw]">TO HIRE</h1>
        </div>
    )
}
export default TiltedText;