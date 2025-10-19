import React, { useState } from "react";
import Clic from "./Clic/Clic";
import Sigin from "./Sigin/Sigin";
import './User.css';

const User = () => {
    const [show, setShow] = useState(false);

    const handleClick = () => {
        setShow(true);
    }

    const handleClose = () => {
        setShow(false);
    }

    return (
        <div>
            {!show && <Clic onClick={handleClick} />}
            {show && (
                <div className="overlay">
                    <div className="modal">
                        <button className="closeBtn" onClick={handleClose}>X</button>
                        <Sigin />
                    </div>
                </div>
            )}
        </div>
    )
}

export default User;