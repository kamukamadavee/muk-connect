import { Link } from "react-router-dom"

import Home from "./Home"
import Profile from "./Profile"
const Header = ({ search, setSearch, setIsLoggedin }) =>{

    return(
        <header>
            <h1>MUK CONNECT</h1>
            
            <form  onSubmit={(e)=>e.preventDefault()}>
                    <label className="search-icon" htmlFor="search-input">🔎</label>
                   
            </form>
             <input 
                       className=""
                       id="search-input"
                       type="text"
                       placeholder="Search..."
                       value={search}
                       onChange={(e)=>setSearch(e.target.value)}
                />
           
                <nav>
                <ul className="links">
                    <li><Link to='/'>Home</Link></li>
                    <li><Link to='/profile'>Profile</Link></li>
                    <li><Link to='/create'>Create</Link></li>
                    <li><Link to='/logIn'>LogIn</Link></li>
                    <li><Link to='/logOut'>LogOut</Link></li>
                    <li><Link to='/about'>About</Link></li>
                </ul>
            <div className="togglebtn">
                <i className="bx bx-menu"></i>

            </div>
            <ul className="dropdown_menu">
                <li><Link to='/'>Home</Link></li>
                <li><Link to='/profile'>Profile</Link></li>
                <li><Link to='/create'>Create</Link></li>
                <li><Link to='/logIn'>LogIn</Link></li>
                <li><Link to='/logOut'>LogOut</Link></li>
                <li><Link to='/about'>About</Link></li>
            </ul>
        </nav>
        </header>
    )
}

export default Header