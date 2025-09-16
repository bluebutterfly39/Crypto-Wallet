import axios from 'axios';

const Backend_Url = 'http://localhost:5000/api';
// const Backend_Url = "http://176.120.66.51:5000/api";

// Get Market Data Function
export const GetMarketData = async () => {
    try {
        const response = await axios.get(`${Backend_Url}/getmarketprice`, {
            withCredentials: true
        });
        return response.data;
    } catch (error) {
        console.error('Error fetching market data:', error);
        throw error;
    }
};