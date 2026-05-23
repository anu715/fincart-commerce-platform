import API from "./api";

export const getAdminAnalytics = async () => {
    const response = await API.get("/admin/analytics");
    return response.data;
};

export const getAllOrders = async () => {
    const response = await API.get("/admin/orders");
    return response.data;
};

export const updateOrderStatus = async (orderId: number, status: string) => {
    const response = await API.put(`/admin/orders/${orderId}/status?status=${status}`);
    return response.data;
};