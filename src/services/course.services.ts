import api from "../lib/axios";
import type { ICourse } from "../types/course.types";

const courseServices = {
    getCourses: async () => {
        const response = await api.get<ICourse[]>("/courses");
        return response.data;
    },
    createCourse: async (payload: ICourse) => {
        const response = await api.post<ICourse>("/courses", payload);
        return response.data;
    },
    updateCourse: async (id: string, payload: ICourse) => {
        const response = await api.put<ICourse>(`/courses/${id}`, payload);
        return response.data;
    },
    deleteCourse: async (id: string) => {
        const response = await api.delete(`/courses/${id}`);
        return response.data;
    },
};

export default courseServices;
