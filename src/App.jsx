
import './App.css'
import { Routes, Route } from "react-router-dom"
import Home from './Pages/Home'
import Shop from './Pages/Shop'
import Gifts from './Pages/Gifts'
import Reedem from './Pages/Reedem'

import Navigation from './Components/Navigation'

import Footer from './Components/Footer'

function App() {

    return (

        <div>

            <Navigation />
            <div className="main-basis">

                <Routes>

                    <Route path='/' element={<Home />} />

                    <Route path='/Shop' element={<Shop />} />

                    <Route path='/Gifts' element={<Gifts />} />

                    <Route path='/Reedem' element={<Reedem />} />

                </Routes>

            </div>
            <Footer />

        </div>

    )

}
export default App
