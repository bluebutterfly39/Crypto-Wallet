import axios, { AxiosError } from "axios";

const Backend_Url = "http://localhost:5000/api";
// const Backend_Url = "http://176.120.66.51:5000/api";

// Wallet Create Function
export const CreateNewWallet = async (accountName: string) => {
  try {
    const response = await axios.post(
      `${Backend_Url}/walletcreate`,
      {
        accountName,
      },
      {
        withCredentials: true,
      }
    );

    const walletData = response.data;

    return walletData;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      const axiosError = error as AxiosError;
      console.error(
        "Axios error creating wallet:",
        axiosError.response?.data || axiosError.message
      );
    } else {
      console.error("Unexpected error:", error);
    }

    return null;
  }
};

// Import Wallet Function
export const ImportWallet = async (
  privateKey: string,
  accountName: string,
  addressType: string
) => {
  try {
    const response = await axios.post(
      `${Backend_Url}/importwallet`,
      { privateKey, accountName, addressType },
      {
        withCredentials: true,
      }
    );

    const importWallet = response.data;

    return importWallet;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      const axiosError = error as AxiosError;
      console.error(
        "Axios error importing wallet:",
        axiosError.response?.data || axiosError.message
      );
    } else {
      console.error("Unexpected error:", error);
    }

    return null;
  }
};

// Transfer Function
export const Transfer = async (
  fromAddress: string,
  toAddress: string,
  amount: string,
  blockchainType: string
) => {
  try {
    const response = await axios.post(
      `${Backend_Url}/transfer`,
      { blockchainType, fromAddress, toAddress, amount },
      {
        withCredentials: true,
      }
    );

    const result = response.data;
    return result;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      const axiosError = error as AxiosError;
      console.error(
        "Axios error transfering wallet: ",
        axiosError.response?.data || axiosError.message
      );
    } else console.error("Unexpected error: ", error);
  }
};

// Token Swap Function
export const TokenSwap = async (
  fromAddress: string,
  toAddress: string,
  amount: string,
  blockchainType: string
) => {
  try {
    const response = await axios.post(
      `${Backend_Url}/tokenswap`,
      { fromAddress, toAddress, amount, blockchainType },
      { withCredentials: true }
    );
    const result = response.data;
    return result;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      const axiosError = error as AxiosError;
      console.error(
        "Axios error token swapping: ",
        axiosError.response?.data || axiosError.message
      );
    } else console.error("Unexpected error: ", error);
  }
};

// Get All Wallets Function
export const GetAllWallets = async () => {
  try {
    const response = await axios.get(`${Backend_Url}/wallets`, {
      withCredentials: true,
    });

    if (!response.data) {
      throw new Error("No data received from server");
    }

    return response.data;
  } catch (error: any) {
    console.error("Get All Wallet Error:", {
      message: error.message,
      response: error.response?.data,
      status: error.response?.status,
      url: `${Backend_Url}/wallets`,
    });

    // Check if the backend is running
    if (error.code === "ECONNREFUSED") {
      throw new Error(
        "Cannot connect to the server. Please make sure the backend is running."
      );
    }
  }
};

// Delete Wallet Function
export const DeleteWallet = async (walletGroupId: string) => {
  try {
    const response = await axios.delete(`${Backend_Url}/deletewallet/`, {
      data: { walletGroupId },
      withCredentials: true,
    });
    return response.data;
  } catch (error) {
    console.error("Delete Wallet Error:", error);
  }
};

// Edit Wallet Function
export const UpdateWallet = async (
  walletGroupId: string,
  newAccountName: string
) => {
  console.log("UpdateWallet called with:", walletGroupId, newAccountName);
  try {
    const response = await axios.put(
      `${Backend_Url}/updatewallet`,
      {
        walletGroupId,
        newAccountName,
      },
      {
        withCredentials: true,
      }
    );
    return response.data;
  } catch (error) {
    console.error("Edit Wallet Error:", error);
  }
};
