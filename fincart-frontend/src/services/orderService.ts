import API from "./api";

export const getUserOrders = async (email: string) => {
    const response = await API.get(`/orders/${email}`);
    return response.data;
};

export const placeOrder = async (email: string) => {
    const response = await API.post(`/orders/place?userEmail=${email}`);
    return response.data;
};