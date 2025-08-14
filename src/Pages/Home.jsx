import Ama from '../assets/amazon.png.png'
import ITU from '../assets/itunes.png.webp'
import Raz from '../assets/Razer.png.webp'
import Ste from '../assets/steam1.jpeg'

const Home = () => {
    return (
        <div className="home-base">
            <div className="home-cont">
                <div className="text-1">
                    <h1>Choose a Gift Card</h1>
                </div>
                <div className="gift-card-list">
                    <div className="gift-card">
                        <img src={Ama} alt="Amazon Gift Card" />
                        <h3>Amazon</h3>
                    </div>
                    <div className="gift-card">
                        <img src={ITU} alt="iTunes Gift Card" />
                        <h3>iTunes</h3>
                    </div>
                    <div className="gift-card">
                        <img src={Raz} alt="Razer Gold Gift Card" />
                        <h3>Razer Gold</h3>
                    </div>
                    <div className="gift-card">
                        <img src={Ste} alt="Steam Gift Card" />
                        <h3>Steam</h3>
                    </div>
                </div>
            </div>
        </div>
    )
}
export default Home