import { NavLink } from 'react-router-dom'
import './Error.css'


const Error = () => {
    return (
        <>
            <div className="error-404-container">
                <div><NavLink to='/'>Back</NavLink></div>
        
                <h1>404</h1>
                <p>Page not found</p>
            </div></>
    )
}
export default Error