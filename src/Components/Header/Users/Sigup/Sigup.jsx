import { Formik, Form } from 'formik';
import * as Yup from 'yup';


import Login from '../Sigin/Login/Login.jsx';
import Password from '../Sigin/Password/Password.jsx';
import Age from "./Age/Age.jsx";
import Surname from './Surname/Surname.jsx';
import Name from './Name/Name.jsx';
import Confirm from './Confirmpassword/Confirm.jsx';


import './Sigup.css'
import Button from '../Sigin/ButtonClic/Button.jsx';
import { NavLink } from 'react-router-dom';



const Sigup = () => {
    const initialValues = {
        name: '',
        surname: '',
        age: '',
        email: '',
        password: '',
        confirm: ''
    };

    const validationSchema = Yup.object({
        name: Yup.string()
            .matches(/^[Ա-Ֆա-ֆa-zA-Z]+$/, 'Անունը պետք է պարունակի միայն տառեր')
            .min(2, 'Անունը պետք է լինի առնվազն 2 տառ')
            .required('Անունը պարտադիր է'),

        surname: Yup.string()
            .matches(/^[Ա-Ֆա-ֆa-zA-Z]+$/, 'Ազգանունը պետք է պարունակի միայն տառեր')
            .min(2, 'Ազգանունը պետք է լինի առնվազն 2 տառ')
            .required('Ազգանունը պարտադիր է'),
        age: Yup.string()
            .matches(/^\d{8}$/, 'Ծննդյան տարեթիվը պետք է լինի 8 թվանշան՝ YYYYMMDD')
            .required('Ծննդյան տարեթիվը պարտադիր է'),
        email: Yup.string()
            .email('Սխալ email')
            .required('Email-ը պարտադիր է'),
        password: Yup.string()
            .min(6, 'Գաղտնաբառը պետք է լինի առնվազն 6 նիշ')
            .required('Գաղտնաբառը պարտադիր է'),
        confirm: Yup.string()

            .min(6, 'Գաղտնաբառը պետք է լինի առնվազն 6 նիշ')
            .oneOf([Yup.ref('password'), null], 'Գաղտնաբառերը չեն համընկնում')
            .required('Գաղտնաբառը պարտադիր է'),
    });

    const onSubmit = (values) => {
        console.log(values);
            alert(`Email: ${values.email}
                \nPassword: ${values.password}
                \nName: ${values.name}
                \nSurname: ${values.surname}
                \nAge: ${values.age}`);
            


    };

    return (
        < div className='sigup'>
            <h1>Խնդրում ենք Գրանցվել</h1>

            <Formik
                initialValues={initialValues}
                validationSchema={validationSchema}
                onSubmit={onSubmit}
            >
                {() => (
                    <Form className="formSigup">
                        <Name />
                        <Surname />
                        <Age />
                        <Login />
                        <Password />
                        <Confirm />
                        <button onClick={onSubmit} className='clicSigup'>Հաստատել</button>
                    </Form>
                )}
            </Formik>


        </div>
    )
}
export default Sigup