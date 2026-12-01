import type { COURSE_CATEGORY_OPTIONS, COURSE_FILTER_OPTIONS } from "../constants/options";

export type CourseCategoryValue = (typeof COURSE_CATEGORY_OPTIONS)[number]["value"];
export type CourseFilterValue = (typeof COURSE_FILTER_OPTIONS)[number]["value"];

export interface ICourse {
    id: string;
    image: string;
    title: string;
    description: string;
    category: CourseCategoryValue;
    instructorAvatar: string;
    instructorName: string;
    instructorJob: string;
    instructorOrganization: string;
    rating: number;
    review: number;
    price: number;
    createdAt: string;
}

export type CourseValues = Omit<ICourse, "id" | "image" | "instructorAvatar" | "rating" | "review" | "price" | "createdAt"> & {
    price: string;
};
export type CourseErrors = Partial<Omit<CourseValues, "category" | "price">> & {
    category?: string;
    price?: string;
};
