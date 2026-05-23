import { useEffect, useState } from "react";
import { getCart, removeCartItem } from "../services/cartService";
import { placeOrder } from "../services/orderService";
import { useNavigate } from "react-router-dom";

function Cart() {

    const [cartItems, setCartItems] = useState([]);
    const navigate = useNavigate();

    const email = localStorage.getItem("email");

    useEffect(() => {
        loadCart();
    }, []);

    const loadCart = async () => {

        if (!email) return;

        const data = await getCart(email);
        setCartItems(data);
    };

    const handleRemove = async (cartItemId: number) => {

        await removeCartItem(cartItemId);

        alert("Item removed");

        loadCart();
    };

    const handlePlaceOrder = async () => {

        if (!email) {
            alert("Please login first");
            return;
        }

        try {
            await placeOrder(email);

            alert("Order placed successfully");

            loadCart();

        } catch (error) {
            console.error(error);
            alert("Order failed. Check wallet balance.");
        }
    };

    const totalAmount = cartItems.reduce(
        (sum: number, item: any) => sum + item.totalPrice,
        0
    );

    return (
        <div className="min-h-screen bg-[#f7f9fb]">

            <header className="bg-white border-b border-gray-200 h-14 flex items-center justify-between px-6">
                <h1 className="text-2xl font-bold">My Cart</h1>

                <button
                    onClick={() => navigate("/dashboard")}
                    className="text-sm text-teal-600 font-semibold"
                >
                    Dashboard
                </button>
            </header>

            <main className="max-w-md mx-auto px-4 py-6">

                <div className="space-y-4">

                    {cartItems.map((item: any) => (

                        <div
                            key={item.id}
                            className="bg-white border border-gray-200 rounded-2xl p-4"
                        >

                            <div className="flex gap-4">

                                <img
                                    src={item.product.imageUrl}
                                    className="w-20 h-20 rounded-xl object-cover bg-gray-100"
                                />

                                <div className="flex-1">

                                    <h3 className="font-semibold">
                                        {item.product.name}
                                    </h3>

                                    <p className="text-sm text-gray-500">
                                        Qty: {item.quantity}
                                    </p>

                                    <p className="text-teal-600 font-bold mt-2">
                                        ₹ {item.totalPrice}
                                    </p>

                                </div>

                                <button
                                    onClick={() => handleRemove(item.id)}
                                    className="text-red-500 text-sm font-semibold"
                                >
                                    Remove
                                </button>

                            </div>

                        </div>

                    ))}

                </div>

                <div className="bg-white border border-gray-200 rounded-2xl p-5 mt-6">

                    <div className="flex justify-between mb-4">
                        <span className="text-gray-500">Total</span>
                        <span className="font-bold text-xl">₹ {totalAmount}</span>
                    </div>

                    <button
                        onClick={handlePlaceOrder}
                        className="w-full bg-black text-white py-3 rounded-xl font-semibold"
                    >
                        Place Order
                    </button>

                </div>

            </main>

        </div>
    )
}

export default Cart;