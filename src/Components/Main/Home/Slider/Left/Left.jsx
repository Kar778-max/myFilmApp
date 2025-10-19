
import { IoMdArrowRoundBack } from "react-icons/io";
import './Left.css'

const Left = ({ onClick }) => {
    return (
        <div className="fff">
            <IoMdArrowRoundBack onClick={onClick} className="Left" />
        </div>
    )
}

export default Left