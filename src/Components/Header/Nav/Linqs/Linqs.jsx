import React from "react";
import './Linqs.css';
import { NavLink } from "react-router-dom";

const Linqs = () => {
  

    return (
        <div className="linqsParent">

            <NavLink to='/'>Home</NavLink>
            <NavLink to='/about'>About</NavLink>
            <NavLink to='/users'>Users</NavLink>
            <NavLink to='/catalog'>Catalog</NavLink>
            
            
        </div>
    );
}

export default Linqs;