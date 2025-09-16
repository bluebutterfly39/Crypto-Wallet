import axios from "axios";

const Backend_Url = "http://localhost:5000/api";
// const Backend_Url = "http://176.120.66.51:5000/api";

// Get Transaction History Function
export const GetTransactionHistory = async (address: string, addressType: string) => {
    try {
        const response = await axios.post(`${Backend_Url}/transhistory`, {
            address,
            addressType
        }, {
            withCredentials: true
        });
        return response.data;
    } catch (error) {
        console.error("Error fetching transaction history:", error);
        throw error;
    }
}