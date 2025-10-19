import React, { useState } from "react";
import './Search.css'
import { CiSearch } from "react-icons/ci";




const Search = () => {
    return (
        <div className="searchPorent">
            <div className="inputsSearch">
                <CiSearch  className="icon"/>
                <input type="text" placeholder="Որոնել Ֆիլմ" />
                
            </div>
        </div>
    )
}
export default Search