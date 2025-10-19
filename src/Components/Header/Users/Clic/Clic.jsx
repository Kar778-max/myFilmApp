import React, { useState } from "react";
import './Clic.css'
import { FaRegUserCircle } from "react-icons/fa";




const Clic = ({ onClick }) => {
    return (
        <div className="clicPorent">
            <button onClick={onClick}><FaRegUserCircle  className="users"/></button>
        </div>
    )
}
export default Clic