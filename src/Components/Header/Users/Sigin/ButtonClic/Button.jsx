import React, { useState } from "react";
import "./Button.css";
import Sigup from "../../Sigup/Sigup";

const Button = () => {
    const [showModal, setShowModal] = useState(false);

    const openModal = () => setShowModal(true);
    const closeModal = () => setShowModal(false);

    return (
        <div className="clics">

            <button className="sigIn">Մուտք</button>

            <button className="sigUp" onClick={openModal}>
                Գրանցում
            </button>
            {showModal && (
                <div className="modalOverlay">
                    <div>
                        <button className="closeBtn" onClick={closeModal}>
                            ✖
                        </button>
                        <Sigup />
                    </div>
                </div>


            )}

        </div>
    );
};

export default Button;