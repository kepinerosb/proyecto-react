import plants from "../data/plants";
import "./ProductsPage.css";

function ProductsPage({addToCart}) {
    return(
        <div className="products-page">
            <h1 className="products-title">🌿Nuestras Plantas</h1>

            <div className="products-grid">
                {plants.map((plant) => (
                    <div className="product-card" key={plant.id}>
                        <img src={plant.image} alt={plant.name} className="product-image" />

                        <div className="product-info">
                            <h3>{plant.name}</h3>
                            <p className="category">{plant.category}</p>
                            <p className="price">${plant.price}</p>

                            <button className="add-btn" onClick={() => addToCart(plant)}>
                                Agregar al Carrito
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}


/* function ProductsPage({addToCart}) {
  const categories = [...new Set(plants.map(plant => plant.category))];

  
  return (
    <div style={{ background: "white", padding: "20px"}}>
      <h2>Productos</h2>

      {categories.map(category => (
        <div key={category}>
            <h3>{category}</h3>

            {plants
            .filter(plant => plant.category === category)
            .map(plant => (
                <div key={plant.id} style={{marginBottom: "20px"}}>
                    <img src={plant.image} alt={plant.name} style={{width: "120px", display: "block"}} />
                    <p>
                        {plant.name} - ${plant.price}
                    </p>

                    <button onClick={() => addToCart(plant)}>
                        Agregar al Carrito
                    </button>
                </div>
            ))}
        </div>
      ))}
    </div>
  );
}; */

export default ProductsPage;
