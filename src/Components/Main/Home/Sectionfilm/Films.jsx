import './Films.css'
import Clicfilm from './clicFilm/Clicfilm';


const Films = ({ dataFilm = [] }) => {
    return (
        <div className="PorentFilms">
            {dataFilm.map((film, index) => (
                <div className="films-min" key={index}>
                    <h3>{film.title}</h3>
                    <img src={film.img} alt={film.title} />
                    <Clicfilm />
                </div>

            ))}

        </div>
    );
};
export default Films