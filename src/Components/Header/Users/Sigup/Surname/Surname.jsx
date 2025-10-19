import {  ErrorMessage, Field } from "formik";
import './Surname.css'


const Surname = () => {
    return (
        <>
            <div className="surnamePorent">
                <Field
                    type="text"
                    name="surname"
                    placeholder="Հավքեք ձեր ազգանունը "
                    className="surnameInput"
                />
                <ErrorMessage name="surname" component="div" className="errorMessage" />
            </div></>
    )
}
export default Surname