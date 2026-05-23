import API from "./api";

export const getAllProducts = async () => {
    const response = await API.get("/products/all");
    return response.data;
};

export const addProduct = async (product: any) => {
    const response = await API.post("/products/add", product);
    return response.data;
};

export const deleteProduct = async (productId: number) => {
    const response = await API.delete(`/products/delete/${productId}`);
    return response.data;
};