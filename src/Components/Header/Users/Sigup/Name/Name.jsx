import {  ErrorMessage, Field } from "formik";
import './Name.css'


const Name = () => {
    return (
        <>
            <div className="namePorent">
                <Field
                    type="text"
                    name="text"
                    placeholder="Հավաքեք ձեր անունը"
                    className="nameInput"
                />
                <ErrorMessage name="name" component="div" className="errorMessage" />
            </div></>
    )
}
export default Name