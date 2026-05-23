import { useEffect, useState } from "react";


import {
    getAdminAnalytics,
    getAllOrders,
    updateOrderStatus
} from "../services/adminService";

import {
    getAllProducts,
    addProduct,
    deleteProduct
} from "../services/productService";

import {
    getRefundRequests,
    approveRefund
} from "../services/refundService";

import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    Tooltip,
    ResponsiveContainer
} from "recharts";

function AdminDashboard() {

    const [analytics, setAnalytics] = useState<any>({});
    const [orders, setOrders] = useState([]);
    const [products, setProducts] = useState([]);
    const [refunds, setRefunds] = useState([]);
    const [search, setSearch] = useState("");
    const [categoryFilter, setCategoryFilter] = useState("ALL");


    const [name, setName] = useState("");
    const [description, setDescription] = useState("");
    const [price, setPrice] = useState("");
    const [stock, setStock] = useState("");
    const [imageUrl, setImageUrl] = useState("");
    const [category, setCategory] = useState("");

    const analyticsData = [
        {
            name: "Users",
            value: analytics.totalUsers || 0
        },
        {
            name: "Products",
            value: analytics.totalProducts || 0
        },
        {
            name: "Orders",
            value: analytics.totalOrders || 0
        }
    ];

    const revenueData = [
        {
            name: "Revenue",
            amount: analytics.totalRevenue || 0
        }
    ];

    useEffect(() => {
        loadAdminData();
    }, []);

    const loadAdminData = async () => {

        const analyticsData = await getAdminAnalytics();
        const ordersData = await getAllOrders();
        const productData = await getAllProducts();
        const refundData = await getRefundRequests();

        setAnalytics(analyticsData);
        setOrders(ordersData);
        setProducts(productData);
        setRefunds(refundData);
    };

    const handleStatusChange = async (
        orderId: number,
        status: string
    ) => {

        await updateOrderStatus(orderId, status);

        alert("Order status updated");

        loadAdminData();
    };

    const handleAddProduct = async () => {

        const product = {
            name,
            description,
            price: Number(price),
            stock: Number(stock),
            imageUrl,
            category
        };

        await addProduct(product);

        alert("Product added");

        setName("");
        setDescription("");
        setPrice("");
        setStock("");
        setImageUrl("");
        setCategory("");

        loadAdminData();
    };

    const handleDeleteProduct = async (
        productId: number
    ) => {

        try {

            await deleteProduct(productId);

            alert("Product deleted");

            loadAdminData();

        } catch (error) {

            console.error(error);

            alert(
                "Cannot delete ordered product"
            );
        }
    };

    const logout = () => {
        localStorage.clear();
        window.location.href = "/login";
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

    const handleApproveRefund = async (refundId: number) => {

        await approveRefund(refundId);

        alert("Refund approved");

        loadAdminData();
    };

    return (

        <div className="min-h-screen bg-[#f7f9fb]">

            <header className="bg-white border-b border-gray-200 h-14 flex justify-between items-center px-6">

                <h1 className="text-2xl font-bold">
                    FinCart Admin
                </h1>

                <button
                    onClick={logout}
                    className="text-gray-700 font-semibold"
                >
                    Logout
                </button>

            </header>

            <main className="max-w-7xl mx-auto px-6 py-8">

                <h2 className="text-3xl font-bold mb-6">
                    Admin Dashboard
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">

                    <div className="bg-white rounded-2xl border border-gray-200 p-6">
                        <p className="text-gray-500">
                            Total Users
                        </p>

                        <h3 className="text-3xl font-bold">
                            {analytics.totalUsers}
                        </h3>
                    </div>

                    <div className="bg-white rounded-2xl border border-gray-200 p-6">
                        <p className="text-gray-500">
                            Total Products
                        </p>

                        <h3 className="text-3xl font-bold">
                            {analytics.totalProducts}
                        </h3>
                    </div>

                    <div className="bg-white rounded-2xl border border-gray-200 p-6">
                        <p className="text-gray-500">
                            Total Orders
                        </p>

                        <h3 className="text-3xl font-bold">
                            {analytics.totalOrders}
                        </h3>
                    </div>

                    <div className="bg-white rounded-2xl border border-gray-200 p-6">
                        <p className="text-gray-500">
                            Revenue
                        </p>

                        <h3 className="text-3xl font-bold">
                            ₹ {analytics.totalRevenue}
                        </h3>
                    </div>

                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">

                    <div className="bg-white border border-gray-200 rounded-2xl p-6">

                        <h3 className="text-xl font-bold mb-4">
                            Platform Overview
                        </h3>

                        <div className="h-64">

                            <ResponsiveContainer width="100%" height="100%">

                                <BarChart data={analyticsData}>

                                    <XAxis dataKey="name" />

                                    <YAxis />

                                    <Tooltip />

                                    <Bar
                                        dataKey="value"
                                        fill="#14B8A6"
                                    />

                                </BarChart>

                            </ResponsiveContainer>

                        </div>

                    </div>

                    <div className="bg-white border border-gray-200 rounded-2xl p-6">

                        <h3 className="text-xl font-bold mb-4">
                            Revenue Overview
                        </h3>

                        <div className="h-64">

                            <ResponsiveContainer width="100%" height="100%">

                                <BarChart data={revenueData}>

                                    <XAxis dataKey="name" />

                                    <YAxis />

                                    <Tooltip />

                                    <Bar
                                        dataKey="amount"
                                        fill="#0F172A"
                                    />

                                </BarChart>

                            </ResponsiveContainer>

                        </div>

                    </div>

                </div>

                <div className="bg-white border border-gray-200 rounded-2xl p-6 mb-8">

                    <h3 className="text-2xl font-bold mb-4">
                        Product Management
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">

                        <input
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Search products"
                            className="border rounded-lg px-4 py-3"
                        />

                        <select
                            value={categoryFilter}
                            onChange={(e) => setCategoryFilter(e.target.value)}
                            className="border rounded-lg px-4 py-3"
                        >
                            <option value="ALL">All Categories</option>
                            <option value="Mobiles">Mobiles</option>
                            <option value="Laptops">Laptops</option>
                            <option value="Audio">Audio</option>
                            <option value="Tablets">Tablets</option>
                        </select>

                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">

                        <input
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Product name"
                            className="border rounded-lg px-4 py-3"
                        />

                        <input
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            placeholder="Description"
                            className="border rounded-lg px-4 py-3"
                        />

                        <input
                            value={price}
                            onChange={(e) => setPrice(e.target.value)}
                            placeholder="Price"
                            className="border rounded-lg px-4 py-3"
                        />

                        <input
                            value={stock}
                            onChange={(e) => setStock(e.target.value)}
                            placeholder="Stock"
                            className="border rounded-lg px-4 py-3"
                        />

                        <input
                            value={imageUrl}
                            onChange={(e) => setImageUrl(e.target.value)}
                            placeholder="Image URL"
                            className="border rounded-lg px-4 py-3"
                        />

                        <input
                            value={category}
                            onChange={(e) => setCategory(e.target.value)}
                            placeholder="Category"
                            className="border rounded-lg px-4 py-3"
                        />

                    </div>

                    <button
                        onClick={handleAddProduct}
                        className="bg-black text-white px-6 py-3 rounded-xl font-semibold mb-6"
                    >
                        Add Product
                    </button>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

                        {filteredProducts.map((product: any) => (

                            <div
                                key={product.id}
                                className="border border-gray-200 rounded-xl p-4 bg-white"
                            >

                                <img
                                    src={product.imageUrl}
                                    className="w-full h-32 object-cover rounded-lg mb-3 bg-gray-100"
                                />

                                <h4 className="font-bold">
                                    {product.name}
                                </h4>

                                <p className="text-sm text-gray-500">
                                    {product.category}
                                </p>

                                <p className="font-semibold text-teal-600">
                                    ₹ {product.price}
                                </p>

                                <p className="text-sm text-gray-500">
                                    Stock: {product.stock}
                                </p>

                                <button
                                    onClick={() => handleDeleteProduct(product.id)}
                                    className="mt-3 bg-red-500 text-white px-4 py-2 rounded-lg text-sm"
                                >
                                    Delete
                                </button>

                            </div>

                        ))}

                    </div>

                </div>

                <div className="bg-white border border-gray-200 rounded-2xl p-6 mb-8">

                    <h3 className="text-2xl font-bold mb-4">
                        Refund Requests
                    </h3>

                    <div className="space-y-4">

                        {refunds.map((refund: any) => (

                            <div
                                key={refund.id}
                                className="border border-gray-200 rounded-xl p-4 flex justify-between items-center"
                            >

                                <div>

                                    <h4 className="font-bold">
                                        Refund #{refund.id}
                                    </h4>

                                    <p className="text-sm text-gray-500">
                                        {refund.userEmail}
                                    </p>

                                    <p className="text-sm text-gray-500">
                                        Order ID: {refund.orderId}
                                    </p>

                                    <p className="font-semibold text-teal-600">
                                        ₹ {refund.amount}
                                    </p>

                                </div>

                                <div className="text-right">

                    <span className="px-3 py-1 bg-yellow-100 text-yellow-700 rounded-full text-sm font-semibold">
                        {refund.status}
                    </span>

                                    {refund.status === "REQUESTED" && (

                                        <button
                                            onClick={() => handleApproveRefund(refund.id)}
                                            className="block mt-3 bg-black text-white px-4 py-2 rounded-lg text-sm"
                                        >
                                            Approve
                                        </button>

                                    )}

                                </div>

                            </div>

                        ))}

                    </div>

                </div>

                <div className="bg-white border border-gray-200 rounded-2xl p-6">

                    <h3 className="text-2xl font-bold mb-4">
                        Orders
                    </h3>

                    <div className="overflow-x-auto">

                        <table className="w-full text-left">

                            <thead>

                            <tr className="border-b">

                                <th className="py-3">
                                    Order ID
                                </th>

                                <th>
                                    User Email
                                </th>

                                <th>
                                    Amount
                                </th>

                                <th>
                                    Status
                                </th>

                                <th>
                                    Update
                                </th>

                            </tr>

                            </thead>

                            <tbody>

                            {orders.map((order: any) => (

                                <tr
                                    key={order.id}
                                    className="border-b"
                                >

                                    <td className="py-3">
                                        #{order.id}
                                    </td>

                                    <td>
                                        {order.userEmail}
                                    </td>

                                    <td>
                                        ₹ {order.totalAmount}
                                    </td>

                                    <td>

                                            <span className="px-3 py-1 bg-teal-100 text-teal-700 rounded-full text-sm font-semibold">
                                                {order.status}
                                            </span>

                                    </td>

                                    <td>

                                        <select
                                            value={order.status}
                                            onChange={(e) =>
                                                handleStatusChange(
                                                    order.id,
                                                    e.target.value
                                                )
                                            }
                                            className="border border-gray-300 rounded-lg px-3 py-2"
                                        >

                                            <option value="PAID">
                                                PAID
                                            </option>

                                            <option value="SHIPPED">
                                                SHIPPED
                                            </option>

                                            <option value="DELIVERED">
                                                DELIVERED
                                            </option>

                                            <option value="CANCELLED">
                                                CANCELLED
                                            </option>

                                            <option value="REFUNDED">
                                                REFUNDED
                                            </option>

                                        </select>

                                    </td>

                                </tr>

                            ))}

                            </tbody>

                        </table>

                    </div>

                </div>

            </main>

        </div>
    )
}

export default AdminDashboard;