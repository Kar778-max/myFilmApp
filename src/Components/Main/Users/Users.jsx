import './users.css'



const Users = ({ Datausers = [] }) => {
    return (
        <div className='userPorent'>
            <h1 className='text'>
                Ահա մեր շատ սիրելի օգտատերերը,
                կարող ես դու էլ միանալ՝ սեղմելով 
                վերևի կոճակի վրա 😊
            </h1>
            {
                Datausers.map((user, index) => (
                    <div key={index} className='user-card'>
                        <h1>{user.firstName}</h1>
                        <h2>{user.lastName}</h2>
                        <h3>{user.age} Տարեկան</h3>
                    </div>
                ))
            }
        </div>
    )
}

export default Users