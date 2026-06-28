import { Link } from "react-router-dom";
import { IoMdMenu } from "react-icons/io";
import { useState } from "react";
import { IoIosCloseCircleOutline } from "react-icons/io";
import { IoIosCloseCircle } from "react-icons/io";




function Header() {
    const [open , setopen] = useState(false)
  return (
    <>
      <header className="bg-slate-900 text-white flex justify-between items-center px-10 py-5 shadow-lg">
        
        <h1 className="text-3xl font-bold text-orange-500">
          E-Commerce
        </h1>

        <ul className="hidden md:flex gap-8 text-lg font-medium">
          <li>
            <Link
              to="/"
              className="hover:text-orange-500 duration-300"
            >
              Home
            </Link>
          </li>

         

          <li>
            <Link
              to="/product"
              className="hover:text-orange-500 duration-300"
            >
              Product
            </Link>
          </li>
        </ul>

      <button className="md:hidden" onClick={()=>setopen(!open)}>
        {open ? <IoIosCloseCircle /> :<IoMdMenu />}
          
      </button>

      {
        open &&(

            
        <ul className=" ">
          <li>
            <Link
              to="/"
              className="hover:text-orange-500 duration-300"
            >
              Home
            </Link>
          </li>

          <li>
            <Link
              to="/about"
              className="hover:text-orange-500 duration-300"
            >
              About
            </Link>
          </li>

          <li>
            <Link
              to="/product"
              className="hover:text-orange-500 duration-300"
            >
              Product
            </Link>
          </li>
        </ul>
       
        )
      }


       

      </header>
    </>
  );
}

export default Header;