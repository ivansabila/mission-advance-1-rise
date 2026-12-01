import { useEffect, useState } from "react";
import type { CourseFilterValue, ICourse } from "../types/course.types";
import courseServices from "../services/course.services";

const useCourseSectionV2 = () => {
    const [activeCategory, setActiveCategory] = useState<CourseFilterValue>("all");
    const [isCustom, setIsCustom] = useState(false);
    const [courses, setCourses] = useState<ICourse[]>([]);
    const [draftCourses, setDraftCourses] = useState<ICourse[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [isSaving, setIsSaving] = useState(false);
    const [isOpenDetailModal, setIsOpenDetailModal] = useState(false);
    const [isOpenFormModal, setIsOpenFormModal] = useState(false);
    const [selectedCourse, setSelectedCourse] = useState<ICourse | null>(null);

    useEffect(() => {
        const fetchCourses = async () => {
            setIsLoading(true);

            try {
                const data = await courseServices.getCourses();
                setCourses(data);
            } catch (error) {
                console.log(error);
            } finally {
                setIsLoading(false);
            }
        };

        fetchCourses();
    }, []);

    useEffect(() => {
        if (isOpenFormModal || selectedCourse) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "visible";
        }
    }, [isOpenFormModal, selectedCourse]);

    const handleOpenCustom = () => {
        setIsCustom(true);
        setDraftCourses(courses);
    };

    const handleCloseCustom = () => {
        if (!isCustom) return;
        setIsCustom(false);
        setDraftCourses([]);
    };

    const handleOpenFormModal = () => {
        if (!isCustom) return;
        setIsOpenFormModal(true);
    };

    const handleCloseFormModal = () => {
        if (!isCustom) return;
        setIsOpenFormModal(false);
        setSelectedCourse(null);
    };

    const handleOpenDetailModal = (course: ICourse) => {
        setIsOpenDetailModal(true);
        setSelectedCourse(course);
    };

    const handleCloseDetailModal = () => {
        setIsOpenDetailModal(false);
        setSelectedCourse(null);
    };

    const handleSubmitFormModal = (course: ICourse) => {
        if (selectedCourse) {
            setDraftCourses((prev) => prev.map((item) => (item.id === course.id ? course : item)));
        } else {
            setDraftCourses((prev) => [course, ...prev]);
        }
    };

    const handleEdit = (course: ICourse) => {
        setIsOpenFormModal(true);
        setSelectedCourse(course);
    };

    const handleDelete = (course: ICourse) => {
        setDraftCourses((prev) => prev.filter((item) => item.id !== course.id));
    };

    const handleSaveCustom = async () => {
        setIsSaving(true);
        try {
            const addedCourses = draftCourses.filter((draft) => !courses.some((orig) => orig.id === draft.id));
            const deletedCourses = courses.filter((orig) => !draftCourses.some((draft) => draft.id === orig.id));
            const updatedCourses = draftCourses.filter((draft) => {
                const orig = courses.find((item) => item.id === draft.id);
                return orig && JSON.stringify(orig) !== JSON.stringify(draft);
            });

            await Promise.all([
                ...addedCourses.map((course) => courseServices.createCourse(course)),
                ...deletedCourses.map((course) => courseServices.deleteCourse(course.id)),
                ...updatedCourses.map((course) => courseServices.updateCourse(course.id, course)),
            ]);

            const freshCourses = await courseServices.getCourses();
            setCourses(freshCourses);
            setDraftCourses([]);
            setIsCustom(false);
        } catch (error) {
            console.log(error);
        } finally {
            setIsSaving(false);
        }
    };

    return {
        activeCategory,
        setActiveCategory,
        isCustom,
        courses,
        isLoading,
        draftCourses,
        handleOpenCustom,
        handleCloseCustom,
        handleOpenFormModal,
        isOpenFormModal,
        handleCloseFormModal,
        handleSubmitFormModal,
        handleOpenDetailModal,
        handleCloseDetailModal,
        selectedCourse,
        handleEdit,
        isOpenDetailModal,
        handleDelete,
        isSaving,
        handleSaveCustom,
    };
};

export default useCourseSectionV2;
