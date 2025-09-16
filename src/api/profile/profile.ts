import axios from 'axios';

const Backend_Url = 'http://localhost:5000/api';
// const Backend_Url = "http://176.120.66.51:5000/api";


interface UserInfo {
    username: string;
    email: string;
    password: string;
}

// Update User Info Function
export const updateUserInfo = async (userInfo: UserInfo) => {
    try {
        const response = await axios.put(`${Backend_Url}/api/update`, userInfo, {
            withCredentials: true
        });
        return response.data;
    } catch (error) {
        console.log("User info update failed", error);
        return { success: false, message: "User info update failed" };
    }
};