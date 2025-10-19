import { ErrorMessage, Field } from "formik";
import './Confirm.css'


const Confirm = () => {
    return (
        <>
            <div className="agePorent">
                <Field
                    type="password"
                    name="confirmpassword"
                    placeholder="Կրկնեք Գախտնաբառը "
                    className="confirmInput"
                />
                <ErrorMessage name="confirmpassword" component="div" className="errorMessage" />
            </div></>
    )
}
export default Confirm