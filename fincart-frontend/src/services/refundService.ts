import API from "./api";

export const getRefundRequests = async () => {
    const response = await API.get("/refunds/all");
    return response.data;
};

export const approveRefund = async (refundId: number) => {
    const response = await API.put(`/refunds/approve/${refundId}`);
    return response.data;
};