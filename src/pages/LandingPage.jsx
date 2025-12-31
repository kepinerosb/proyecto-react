import {Link} from "react-router-dom";
import "././LandingPage.css"

function LandingPage() {
  return (
    <div className="container">
      <h1>Paradise Nursery</h1>
      <p className="eslogan">"ESTAMOS COMPROMETIDOS CON LA NATURALEZA</p> <p className="eslogan">BRINDANDO UNA EXPERIENCIA ÚNICA DE CONEXIÓN CON</p> <p className="eslogan">LA PACHA MAMA"</p>
      <Link to="/products">
        <button>Comenzar</button>
      </Link>
    </div>
  );
}


export default LandingPage;
