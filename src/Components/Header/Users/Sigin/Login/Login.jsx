import { Formik, Field, ErrorMessage } from 'formik';
import './Login.css';

const Login = () => (
  <div className="emailPorent">
    <Field
      type="email"
      name="email"
      placeholder="Հավաքեք ձեր Email Հասցեն"
      className="emailInput"
    />
    <ErrorMessage name="email" component="div" className="errorMessage" />
  </div>
);

export default Login;