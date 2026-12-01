import axios from "axios";
import api from "../lib/axios";
import type { IRegisterResponse, RegisterPayload } from "../types/auth.types";

const authServices = {
    getUserByEmail: async (email: string): Promise<IRegisterResponse | null> => {
        const normalizedEmail = email.trim().toLowerCase();
        try {
            const response = await api.get<IRegisterResponse[]>("/users", {
                params: { email: normalizedEmail },
            });
            const matchedUser = response.data.find((user) => user.email.trim().toLowerCase() === normalizedEmail);
            return matchedUser ?? null;
        } catch (error) {
            if (axios.isAxiosError(error) && error.response?.status === 404) {
                return null;
            }
            throw error;
        }
    },
    isEmailRegistered: async (email: string): Promise<boolean> => {
        const user = await authServices.getUserByEmail(email);
        return Boolean(user);
    },
    register: async (payload: RegisterPayload): Promise<IRegisterResponse> => {
        const response = await api.post<IRegisterResponse>("/users", payload);
        return response.data;
    },
};

export default authServices;
