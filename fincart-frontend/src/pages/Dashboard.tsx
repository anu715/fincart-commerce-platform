import { useEffect, useState } from "react";
import { getAllProducts } from "../services/productService";
import { getWalletBalance } from "../services/walletService";
import { getUserOrders } from "../services/orderService";
import { addToCart } from "../services/cartService";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

function Dashboard() {

    const [products, setProducts] = useState([]);
    const [walletBalance, setWalletBalance] = useState(0);
    const [orders, setOrders] = useState([]);
    const [search, setSearch] = useState("");
    const [categoryFilter, setCategoryFilter] = useState("ALL");

    const email = localStorage.getItem("email");
    const navigate = useNavigate();

    useEffect(() => {

        loadData();

    }, []);

    const loadData = async () => {

        try {

            const productData = await getAllProducts();
            setProducts(productData);

            if (email) {

                const balance = await getWalletBalance(email);
                setWalletBalance(balance);

                const orderData = await getUserOrders(email);
                setOrders(orderData);
            }

        } catch (error) {

            console.error(error);
        }
    };

    const logout = () => {
        localStorage.clear();
        window.location.href = "/login";
    };

    const handleAddToCart = async (productId: number) => {

        if (!email) {
            toast.error("Please login first");
            return;
        }

        try {
            await addToCart(email, productId, 1);
            toast.success("Product added to cart");
        } catch (error) {
            console.error(error);
            toast.error("Failed to add product");
        }
    };
    const filteredProducts = products.filter((product: any) => {

        const matchesSearch = product.name
            .toLowerCase()
            .includes(search.toLowerCase());

        const matchesCategory =
            categoryFilter === "ALL" ||
            product.category === categoryFilter;

        return matchesSearch && matchesCategory;
    });

    return (

        <div className="bg-[#f7f9fb] min-h-screen">

            <header className="sticky top-0 bg-white border-b border-gray-200 h-14 flex justify-between items-center px-6">

                <div className="flex items-center gap-3">

                    <h1 className="text-2xl font-bold">
                        FinCart
                    </h1>

                </div>

                <div className="flex items-center gap-4">

                    <button
                        onClick={() => navigate("/cart")}
                        className="text-gray-700 font-semibold"
                    >
                        Cart
                    </button>

                    <button
                        onClick={logout}
                        className="flex items-center gap-2 text-gray-700"
                    >
                        Logout
                    </button>

                </div>

            </header>

            <main className="max-w-md mx-auto px-4 py-6 pb-24">

                <section className="mb-6">

                    <div className="bg-[#131b2e] rounded-2xl p-6 text-white relative overflow-hidden">

                        <div className="relative z-10">

                            <p className="text-sm opacity-70 mb-2 uppercase">
                                Wallet Balance
                            </p>

                            <h2 className="text-4xl font-bold mb-6">
                                ₹ {walletBalance}
                            </h2>

                            <button
                                className="bg-teal-500 px-6 py-3 rounded-xl w-full font-semibold"
                            >
                                Top Up
                            </button>

                        </div>

                    </div>

                </section>

                <section className="mb-6">

                    <div className="flex justify-between mb-4">

                        <h3 className="text-2xl font-bold">
                            Shop Collection
                        </h3>

                    </div>
                    <div className="grid grid-cols-1 gap-3 mb-4">

                        <input
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Search products"
                            className="border border-gray-300 rounded-xl px-4 py-3 outline-none"
                        />

                        <select
                            value={categoryFilter}
                            onChange={(e) => setCategoryFilter(e.target.value)}
                            className="border border-gray-300 rounded-xl px-4 py-3 outline-none"
                        >
                            <option value="ALL">All Categories</option>
                            <option value="Mobiles">Mobiles</option>
                            <option value="Laptops">Laptops</option>
                            <option value="Audio">Audio</option>
                            <option value="Tablets">Tablets</option>
                        </select>

                    </div>

                    <div className="grid grid-cols-2 gap-4">

                        {filteredProducts.map((product: any) => (

                            <div
                                key={product.id}
                                className="bg-white rounded-2xl border border-gray-200 overflow-hidden"
                            >

                                <img
                                    src={product.imageUrl}
                                    className="w-full h-36 object-cover"
                                />

                                <div className="p-3">

                                    <p className="text-xs text-gray-400 uppercase mb-1">
                                        {product.category}
                                    </p>

                                    <h4 className="font-semibold mb-2">
                                        {product.name}
                                    </h4>

                                    <div className="flex justify-between items-center">

                                        <p className="font-bold text-teal-600">
                                            ₹ {product.price}
                                        </p>

                                        <button
                                            onClick={() => handleAddToCart(product.id)}
                                            className="bg-black text-white w-9 h-9 rounded-lg"
                                        >
                                            +
                                        </button>

                                    </div>

                                </div>

                            </div>

                        ))}

                    </div>

                </section>

                <section>

                    <div className="flex justify-between items-center mb-4">

                        <h3 className="text-2xl font-bold">
                            Recent Orders
                        </h3>

                    </div>

                    <div className="space-y-4">

                        {orders.map((order: any) => (

                            <div
                                key={order.id}
                                className="bg-white border border-gray-200 rounded-2xl p-4"
                            >

                                <div className="flex justify-between items-center">

                                    <div>

                                        <h4 className="font-semibold">
                                            Order #{order.id}
                                        </h4>

                                        <p className="text-sm text-gray-500">
                                            {order.orderDate}
                                        </p>

                                    </div>

                                    <div className="text-right">

                                        <p className="font-bold">
                                            ₹ {order.totalAmount}
                                        </p>

                                        <span className="text-sm text-teal-600 font-semibold">
                                            {order.status}
                                        </span>

                                    </div>

                                </div>

                            </div>

                        ))}

                    </div>

                </section>

            </main>

        </div>
    )
}

export default Dashboard