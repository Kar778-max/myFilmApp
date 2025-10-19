
import { Formik, Form } from 'formik';
import * as Yup from 'yup';
import Login from './Login/Login.jsx';
import Password from './Password/Password.jsx';
import Buutton from './ButtonClic/Button.jsx';
import './Sigin.css';

const Sigin = () => {

  const initialValues = {
    email: '',
    password: ''
  };

  const validationSchema = Yup.object({
    email: Yup.string()
      .email('Սխալ email')
      .required('Email-ը պարտադիր է'),
    password: Yup.string()
      .min(6, 'Գաղտնաբառը պետք է լինի առնվազն 6 նիշ')
      .required('Գաղտնաբառը պարտադիր է')
  });

  const onSubmit = (values) => {
    console.log(values);
    alert(`Email: ${values.email}\nԳաղտնաբառ: ${values.password}`);
  };

  return (
    <div className="sigin">
      <h1>Խնդրում ենք մուտք գործել</h1>

      <Formik
        initialValues={initialValues}
        validationSchema={validationSchema}
        onSubmit={onSubmit}
      >
        {() => (
          <Form className="form">
            <Login />
            <Password />
            <Buutton />
            </Form>
        )}
      </Formik>
    </div>
  );
};

export default Sigin;