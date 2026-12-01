import { useEffect, useRef, useState } from "react";
import type { CourseErrors, CourseValues, ICourse } from "../types/course.types";
import { isValidPrice } from "../utils/validation";
import { parsePrice } from "../utils/price";

interface IUseCourseFormModal {
    initialValues: CourseValues;
    onClose: () => void;
    onSubmit: (course: ICourse) => void;
    course?: ICourse | null;
}

const useCourseFormModalV2 = ({ initialValues, onClose, onSubmit, course }: IUseCourseFormModal) => {
    const [values, setValues] = useState(initialValues);
    const [errors, setErrors] = useState<CourseErrors>({});
    const dropdownRef = useRef<HTMLFormElement>(null);

    useEffect(() => {
        const handleOutsideClick = (event: MouseEvent) => {
            if (event.target instanceof Node && dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                onClose();
            }
        };
        document.addEventListener("mousedown", handleOutsideClick);
        return () => {
            document.removeEventListener("mousedown", handleOutsideClick);
        };
    }, [onClose]);

    const handleChange = (key: keyof CourseValues, value: string) => {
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
        const validationErrors: CourseErrors = {};

        if (!values.title.trim()) {
            validationErrors.title = "Judul Kelas wajib diisi";
        }
        if (!values.description.trim()) {
            validationErrors.description = "Deskripsi Kelas wajib diisi";
        }
        if (!values.category.trim()) {
            validationErrors.category = "Kategori Kelas wajib diisi";
        }
        if (!values.instructorName.trim()) {
            validationErrors.instructorName = "Nama Pengajar wajib diisi";
        }
        if (!values.instructorJob.trim()) {
            validationErrors.instructorJob = "Pekerjaan Pengajar wajib diisi";
        }
        if (!values.instructorOrganization.trim()) {
            validationErrors.instructorOrganization = "Kantor Pengajar wajib diisi";
        }
        if (!values.price) {
            validationErrors.price = "Harga Kelas wajib diisi";
        } else if (!isValidPrice(values.price)) {
            validationErrors.price = "Harga Kelas tidak valid";
        }

        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            return;
        }

        setErrors({});

        const randomIndex = Math.floor(Math.random() * 9) + 1;
        const payload: ICourse = {
            id: course?.id ?? Date.now().toString(),
            image: course?.image ?? `/images/card-image-${randomIndex}.jpg`,
            title: values.title.trim(),
            description: values.description.trim(),
            category: values.category,
            instructorAvatar: course?.instructorAvatar ?? `/images/card-profile-${randomIndex}.png`,
            instructorName: values.instructorName.trim(),
            instructorJob: values.instructorJob.trim(),
            instructorOrganization: values.instructorOrganization.trim(),
            rating: course?.rating ?? 0,
            review: course?.review ?? 0,
            price: parsePrice(values.price),
            createdAt: course?.createdAt ?? Date.now().toString(),
        };
        onSubmit(payload);
        onClose();
    };

    return {
        values,
        dropdownRef,
        handleChange,
        handleSubmit,
        errors,
    };
};

export default useCourseFormModalV2;
