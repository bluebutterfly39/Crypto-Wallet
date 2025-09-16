import axios from "axios";

const Backend_Url = "http://localhost:5000/api";
// const Backend_Url = "http://176.120.66.51:5000/api";

// Get Bank Data Function
export const GetBankData = async () => {
    try {
        const response = await axios.get(`${Backend_Url}/getbankdata`);
        return response.data;
    } catch (error) {
        console.error("Error fetching bank data:", error);
        throw error;
    }
};

// Update Bank Data Function
export const UpdateBankData = async (bankData: any) => {
    try {
        const response = await axios.put(`${Backend_Url}/updatebankdata`, bankData);
        return response.data;
    } catch (error) {
        console.error("Error updating bank data:", error);
        throw error;
    }
};