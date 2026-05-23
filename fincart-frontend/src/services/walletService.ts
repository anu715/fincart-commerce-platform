import API from "./api";

export const getWalletBalance = async (email: string) => {
    const response = await API.get(`/wallet/balance/${email}`);
    return response.data;
};