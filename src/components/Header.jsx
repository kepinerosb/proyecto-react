import { Link } from "react-router-dom";
import "./../components/Header.css"

function Header({cartCount}){
    return(
        <header>
            <div className="indice">
            <nav>
                
                <Link to="/"><h2>Inicio  |</h2></Link> {""}
                
                
                <Link  to="/products"><h2>Productos  |</h2></Link>{""}
                
                
                <Link  to="/cart"><h2>🛒 {cartCount}</h2></Link>
                
            </nav>
            </div>
        </header>
    ); 
}

export default Header;