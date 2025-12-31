import "./../pages/CartPage.css"

function CartPage({
    cartItems,
    increaseQuantity,
    decreaseQuantity,
    removeItem,
}) {
    const totalItems = cartItems.reduce(
        (total, item) => total + item.quantity,
        0
    );

    const totalPrice = cartItems.reduce(
        (total, item) => total + item.price * item.quantity,
        0
    );

    return (
        <div className="fondoCarrito" style={{ padding: "50px", margin: "20px"}}>
            <h2 className="carrito">Carrito de Compras</h2>

            {cartItems.length === 0 ? (
                <p className="vacio">Tu carrito está vacío</p>
            ) : (
                <>
                    {cartItems.map(item => (
                        <div key={item.id} style={{ marginBottom: "20px"}}>
                            <img className="planta" src={item.image} alt={item.name} width="120" />

                            <h4>Nombre: {item.name}</h4>
                            <div className="precioCantidad">
                                <p className="price">Precio: ${item.price}</p>
                                <p className="cantidad">Cantidad: {item.quantity}</p>
                            </div>
                            <p className="subtotal">Subtotal: ${item.price * item.quantity}</p>


                            <button className="remove" onClick={() => decreaseQuantity(item.id)}>
                                -
                            </button>
                            <button className="remove" onClick={() => increaseQuantity(item.id)}>
                                +
                            </button>

                            <button className="remove" onClick={() => removeItem(item.id)}>
                                Eliminar
                            </button>

                            <hr />
                        </div>
                    ))}

                    <h3 className="total">Total de plantas: {totalItems}</h3>
                    <h3 className="totalPagar">Total a pagar: ${totalPrice}</h3>
                    <button className="pago" onClick={() => alert("TU PAGO HA SIDO REALIZADO CON ÉXITO")}>PAGAR</button>
                </>
            )}
        </div>
    );
}

export default CartPage;
