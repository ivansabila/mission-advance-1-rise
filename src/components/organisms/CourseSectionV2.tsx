import useCourseSectionV2 from "../../hooks/useCourseSectionV2";
import Button from "../atoms/Button";
import Heading from "../atoms/Heading";
import Text from "../atoms/Text";
import CourseCategory from "../molecules/CourseCategory";
import CourseDetailModalV2 from "./CourseDetailModalV2";
import CourseFormModalV2 from "./CourseFormModalV2";
import CourseListV2 from "./CourseListV2";

const CourseSectionV2 = () => {
    const {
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
    } = useCourseSectionV2();

    return (
        <section className="flex flex-col gap-6 sm:gap-8">
            <header className="flex flex-col gap-2.5">
                <Heading level={2} size={{ base: 4, sm: 3 }}>
                    Koleksi Video Pembelajaran Unggulan
                </Heading>
                <Text weight="medium">Jelajahi Dunia Pengetahuan Melalui Pilihan Kami!</Text>
            </header>
            <CourseCategory value={activeCategory} onChange={setActiveCategory} />
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-5 sm:gap-x-6 sm:gap-y-8">
                {isCustom ? (
                    <>
                        <Button className="sm:col-span-2" variant="primary" type="button" disabled={isSaving} onClick={handleSaveCustom}>
                            {isSaving ? "Loading..." : "Simpan"}
                        </Button>
                        <Button className="bg-error-background text-error" type="button" onClick={handleCloseCustom}>
                            Batal
                        </Button>
                        <Button className="bg-background-primary col-span-full" variant="outline" type="button" onClick={handleOpenFormModal}>
                            Tambah Kelas
                        </Button>
                    </>
                ) : (
                    <Button className="bg-background-primary col-span-full" variant="outline" type="button" onClick={handleOpenCustom}>
                        Kelola Data
                    </Button>
                )}
            </div>
            {isLoading ? (
                <Text className="text-center" weight="medium">
                    Memuat Kelas...
                </Text>
            ) : courses.length === 0 ? (
                <Text className="text-center" weight="medium">
                    Kelas Tidak Tersedia
                </Text>
            ) : (
                <CourseListV2 courses={isCustom ? draftCourses : courses} onDetail={handleOpenDetailModal} onEdit={isCustom ? handleEdit : undefined} onDelete={isCustom ? handleDelete : undefined} />
            )}
            {isOpenDetailModal && selectedCourse && <CourseDetailModalV2 onClose={handleCloseDetailModal} course={selectedCourse} />}
            {isOpenFormModal && <CourseFormModalV2 onClose={handleCloseFormModal} onSubmit={handleSubmitFormModal} course={selectedCourse} />}
        </section>
    );
};

export default CourseSectionV2;
