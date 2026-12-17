import React from 'react'
import {navItems} from '../data/Navbar'
import { Link } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';

const Navbar = () => {
  return (
    <nav className="bg-white shadow-md py-3">
        <div className="w-360 mx-auto flex justify-between items-center">
            {/* https://renstate.kwst.net/site/light/index.html# */}
            <div>
                Mywebsite
            </div>
            <ul className="hidden md:flex items-center gap-8">
                {navItems.map((item) =>(
                    <li key={item.id} className="relative group">
                        {item.dropdown ? (
                            <>
                                <button className="flex items-center gap-1 py-2 font-medium hover:text-gray-500">
                                    {item.name}
                                    <ChevronDown size={16} />
                                </button>
                                <ul className="absolute left-0 top-full hidden group-hover:block bg-gray-800 shadow-lg rounded-md">
                                    {item.dropdown.map((subItem) =>(
                                        <li key={subItem.id}>
                                            <a href={subItem.link}>
                                                {subItem.name}
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            </>
                        ):(
                            <>
                            <a href={item.link}>
                                {item.name}
                            </a>
                            </>
                        )}
                    </li>
                ))}
            </ul>
        </div>
    </nav>
  )
}

export default Navbar
