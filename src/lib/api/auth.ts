import axios from "axios";
import env from "@/lib/env";
import { ENDPOINTS } from "@/lib/api/endpoints";

type RefreshResponse = {
  accessToken: string;
};

export const refreshAccessToken = async (): Promise<string> => {
  const res = await axios.post<RefreshResponse>(
    `${env.VITE_API_URL}/${ENDPOINTS.auth.refresh}`,
    {},
    {
      withCredentials: true,
      headers: {
        "Content-Type": "application/json"
      }
    }
  );

  const token = res.data.accessToken;

  if (!token) {
    throw new Error("Không nhận được token mới. Vui lòng đăng nhập lại.");
  }

  return token;
};
