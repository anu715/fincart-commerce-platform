import API from "./api";

export const addToCart = async (
    userEmail: string,
    productId: number,
    quantity: number
) => {
    const response = await API.post(
        `/cart/add?userEmail=${userEmail}&productId=${productId}&quantity=${quantity}`
    );

    return response.data;
};

export const getCart = async (userEmail: string) => {
    const response = await API.get(`/cart/${userEmail}`);
    return response.data;
};

export const removeCartItem = async (cartItemId: number) => {
    const response = await API.delete(`/cart/remove/${cartItemId}`);
    return response.data;
};