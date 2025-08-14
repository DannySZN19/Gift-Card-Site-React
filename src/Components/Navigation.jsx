

import { Link } from "react-router-dom"
const Navigation = () => {
    return (
        <nav className="navbar">
            
            <div className="logo">Drix Exchange</div>

            <ul className="nav-menu">

                <li><Link to="/">Home</Link></li>
                <li><Link to="/Shop">Shop</Link></li>
                <li><Link to="/Gifts">Gifts</Link></li>
                <li><Link to="/Reedem">Reedem</Link></li>
            </ul>
        </nav>
    )
}
export default Navigation