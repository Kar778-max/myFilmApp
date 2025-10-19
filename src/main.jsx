
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { dataVideo } from './Data/DataSlider/Slider.js'
import { dataFilm } from './Data/Data.js'
import { Datausers } from './Data/datausers/Users.js'


import { BrowserRouter } from 'react-router-dom'

createRoot(document.getElementById('root')).render(

    <BrowserRouter>
        <App data={dataVideo} dataFilm={dataFilm} usersData={Datausers}/>
    </BrowserRouter>

)
