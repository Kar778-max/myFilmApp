import React, { useState } from "react";
import './Slider.css'
import Left from "./Left/Left";
import Right from "./Right/Right";

const Slider = ({dataVideo}) => {
    const [index, setIndex] = useState(0);


    const prevSlide = () => setIndex(index === 0 ? dataVideo.length - 1 : index - 1);
    const nextSlide = () => setIndex(index === dataVideo.length - 1 ? 0 : index + 1);

    return (
        <div className="porentVideo">
            <Left onClick={prevSlide} className="arrow" />
            <div className="video-item">
                <video controls autoPlay muted src={dataVideo[index].src} >
                    <source type="video/mp4" className="mp4" />
                </video>

            </div>
            <Right onClick={nextSlide} className="arrow" />
        </div>
    );
}
export default Slider
