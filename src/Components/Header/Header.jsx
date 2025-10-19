import React, { useState } from "react";
import './Header.css'
import Logo from '../../assets/img/logo.png'
import Nav from "./Nav/Nav";
import Search from "./Search/Search";
import User from "./Users/User";




const Header = () => {
    return (
        <div className="porentHeader">
            <div className="imgBox">
                <img src={Logo} />
            </div>
            <Nav />
            <Search />
            <User />


        </div>
    )
}
export default Header