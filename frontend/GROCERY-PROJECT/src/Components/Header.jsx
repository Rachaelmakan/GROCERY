
   import {Link} from 'react-router-dom'
   function Header(){

    return(
        <header>
            <h2>MegaStore</h2>
            <div>
                <span></span>
                <i className="bx bx-cart"></i>
            </div>
            <nav>
                <link to ='/'>Home</link>
                <link to='/Cart'>Cart</link>
            </nav>

        </header>
    )
}
export default Header;

