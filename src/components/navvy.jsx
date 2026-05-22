import flag from "../assets/flag.png"

import { RxHamburgerMenu } from "react-icons/rx";
import { MdClose } from "react-icons/md";
import { useState } from "react";

const Navvy = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };
  return (
    <div className="relative flex justify-center p-[2rem]">
      <div className="w-[70%] flex justify-between">
        <div className="w-full lg:w-[15%] flex justify-between">
          {/* <img src="" alt="" /> */}
          <p>mono</p>

          <button onClick={toggleMenu} className="block lg:hidden">
            {isOpen ? <MdClose size={20} /> : <RxHamburgerMenu size={20} />}
          </button>
        </div>
        <div className={`${isOpen ? 'block' : 'hidden'} lg:block w-[66%] absolute top-[6rem] right-[11rem] lg:w-[65%] lg:static lg:flex lg:justify-between border-4 border-red-600}`}>
          <ul className=" w-full flex flex-col border-2 border-orange-600 lg:w-[60%] lg:flex-row justify-between">
            <li className="flex gap-4 group">
                Product
                <span>v</span>
                <div className="absolute top-[5rem] lg:hidden group-hover:block border-2">
                  <p>1</p>
                  <p>2</p>
                </div>
            </li>
            <li className="flex gap-4">
                Product
                <span>v</span>
            </li>
            <li className="flex gap-4">
                Product
                <span>v</span>
            </li>
            <li className="flex gap-4">
                Product
                <span>v</span>
            </li>
        
          </ul>
          <div className=" hidden lg:w-[20%] lg:flex items-center justify-between">
            <img src={flag} alt="flag" className="w-10 h-5" />
            <button>login</button>
            <button>Sign up</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navvy;
