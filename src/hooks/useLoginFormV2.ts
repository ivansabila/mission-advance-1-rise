import { useState } from "react";
import type { ILoginValues, LoginErrors } from "../types/auth.types";
import { isValidEmail } from "../utils/validation";
import { useNavigate } from "react-router";
import authServices from "../services/auth.services";

const useLoginFormV2 = (initialValues: ILoginValues) => {
    const [values, setValues] = useState(initialValues);
    const [errors, setErrors] = useState<LoginErrors>({});
    const [isSubmitting, setIsSubmitting] = useState(false);
    const navigate = useNavigate();

    const handleChange = (key: keyof ILoginValues, value: string) => {
        setValues((prev) => ({
            ...prev,
            [key]: value,
        }));
        setErrors((prev) => ({
            ...prev,
            [key]: undefined,
        }));
    };

    const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (isSubmitting) return;
        const validationErrors: LoginErrors = {};

        if (!values.email.trim()) {
            validationErrors.email = "Email wajib diisi";
        } else if (!isValidEmail(values.email)) {
            validationErrors.email = "Email tidak valid";
        }

        if (!values.password) {
            validationErrors.password = "Kata Sandi wajib diisi";
        }

        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            return;
        }

        setIsSubmitting(true);
        try {
            const existingUser = await authServices.getUserByEmail(values.email);
            if (!existingUser || existingUser.password !== values.password) {
                setErrors({ password: "Email atau password yang Anda masukkan salah" });
                return;
            }
            navigate("/v2");
        } catch (error) {
            console.log(error);
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleGoToRegister = () => {
        navigate("/register/v2");
    };

    return {
        values,
        handleChange,
        handleSubmit,
        handleGoToRegister,
        errors,
        isSubmitting,
    };
};

export default useLoginFormV2;
