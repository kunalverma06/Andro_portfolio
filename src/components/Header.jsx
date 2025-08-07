import { CiMenuKebab } from "react-icons/ci";
const Header = () => {
    return(
        <div className=" fixed flex w-full  items-center justify-end p-10 z-10">
            <button className="bg-black text-white px-4 py-2 rounded-full border-4  border-white hover:bg-gray-800 transition duration-300">
                Hire me
           </button>
           <CiMenuKebab  className=" text-white text-2xl ml-3 "/>

        </div>
    )
} 
export default Header;