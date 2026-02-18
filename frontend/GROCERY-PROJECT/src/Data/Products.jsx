import { useState, useEffect } from "react";

function Product() {
  // Load cart from localStorage or start empty
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem("cart");
    return savedCart ? JSON.parse(savedCart) : [];
  });

  // Example products
  const products = [
    { id: 1,
       name: "Apple",
       
        price: 100 },

    { id: 2, 
      name: "Banana",
      
       price: 50 },
    { id: 3,
       name: "Mango",
      
        price: 150 },
  ];

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  // Add product to cart
  const addToCart = (product) => {
    setCart(prevCart => {
      const existing = prevCart.find(item => item.id === product.id);
      if (existing) {
        // Increase quantity if already in cart
        return prevCart.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        // Add new product with quantity 1
        return [...prevCart, { ...product, quantity: 1 }];
      }
    });
  };

  // Remove product completely from cart
  const removeFromCart = (productId) => {
    setCart(prevCart => prevCart.filter(item => item.id !== productId));
  };

  // Decrease quantity by 1, remove if quantity becomes 0
  const decreaseQuantity = (productId) => {
    setCart(prevCart =>
      prevCart
        .map(item =>
          item.id === productId
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter(item => item.quantity > 0)
    );
  };

  // Calculate total price
  const totalPrice = cart.reduce((total, item) => total + item.price * item.quantity, 0);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Products</h2>
      <div style={{ display: "flex", gap: "20px" }}>
        {products.map(product => (
          <div key={product.id} style={{ border: "1px solid #ccc", padding: "10px" }}>
            <h4>{product.name}</h4>
            <p>Price: KES {product.price}</p>
            <button onClick={() => addToCart(product)}>Add to Cart</button>
          </div>
        ))}
      </div>

      <h2 style={{ marginTop: "40px" }}>Cart</h2>
      {cart.length === 0 && <p>Your cart is empty</p>}
      {cart.map(item => (
        <div key={item.id} style={{ border: "1px solid #aaa", margin: "10px 0", padding: "10px" }}>
          <h4>{item.name}</h4>
          <p>Price: KES {item.price}</p>
          <p>Quantity: {item.quantity}</p>
          <button onClick={() => decreaseQuantity(item.id)} style={{ marginRight: "10px" }}>
            -
          </button>
          <button onClick={() => addToCart(item)} style={{ marginRight: "10px" }}>
            +
          </button>
          <button onClick={() => removeFromCart(item.id)}>Remove</button>
        </div>
      ))}

      {cart.length > 0 && (
        <h3>Total Price: KES {totalPrice}</h3>
      )}
    </div>
  );
}

export default Product;
