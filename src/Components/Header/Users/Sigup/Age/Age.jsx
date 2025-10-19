import {  ErrorMessage, Field } from "formik";
import './Age.css'


const Age = () => {
    return (
        <>
            <div className="agePorent">
                <Field
                    type="number"
                    name="age"
                    placeholder="Քանի տարեկան եք "
                    className="ageInput"
                />
                <ErrorMessage name="age" component="div" className="errorMessage" />
            </div></>
    )
}
export default Age