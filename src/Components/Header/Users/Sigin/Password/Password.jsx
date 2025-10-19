import React from "react";
import { Formik,ErrorMessage,Field } from "formik";
import "./Password.css";

const Password = ({ formik }) => (
  <div className="inputParent">
      <Field
      type="password"
      name="password"
      placeholder="Հավաքեք ձեր գախտնաբառը"
      className="passwordInput"
    />
    <ErrorMessage name="password" component="div" className="errorMessage" />
  </div>
 
);

export default Password;