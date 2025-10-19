import './Home.css'
import Slider from './Slider/Slider'
import Films from './Sectionfilm/Films'




const Home = ({ dataVideo, dataFilm }) => {
    return (
        <div className='Porenthome'>
            <Slider dataVideo={dataVideo} />
            <Films dataFilm={dataFilm} />
        </div>
    )
}
export default Home