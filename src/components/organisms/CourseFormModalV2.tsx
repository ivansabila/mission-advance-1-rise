import Heading from "../atoms/Heading";
import Button from "../atoms/Button";
import { X } from "lucide-react";
import FormField from "../molecules/FormField";
import type { ICourse } from "../../types/course.types";
import useCourseFormModalV2 from "../../hooks/useCourseFormModalV2";
import SelectField from "../molecules/SelectField";
import { COURSE_CATEGORY_OPTIONS } from "../../constants/options";

export interface ICourseFormModalProps {
    onClose: () => void;
    onSubmit: (course: ICourse) => void;
    course?: ICourse | null;
}

const CourseFormModalV2 = (props: ICourseFormModalProps) => {
    const { onClose, course, onSubmit } = props;
    const { values, dropdownRef, handleChange, handleSubmit, errors } = useCourseFormModalV2({
        initialValues: {
            title: course?.title || "",
            description: course?.description || "",
            category: course?.category || "marketing",
            instructorName: course?.instructorName || "",
            instructorJob: course?.instructorJob || "",
            instructorOrganization: course?.instructorOrganization || "",
            price: course?.price.toString() || "",
        },
        onClose,
        onSubmit,
        course,
    });

    return (
        <dialog className="fixed inset-0 size-full p-5 flex justify-center items-center bg-black/25 backdrop-blur-sm z-20">
            <form className="w-full max-w-147.5 max-h-[85vh] flex flex-col bg-background-primary border border-border rounded-lg overflow-hidden" ref={dropdownRef} onSubmit={handleSubmit}>
                <div className="p-4 sm:p-5 flex justify-between items-center gap-4 border-b border-border bg-background-primary shrink-0">
                    <Heading className="text-body-medium/5" level={2} size={{ base: 6, sm: 6 }}>
                        {course ? "Edit Kelas" : "Tambah Kelas"}
                    </Heading>
                    <Button variant="ghost" size="icon" type="button" onClick={onClose}>
                        <X size={20} />
                    </Button>
                </div>
                <div className="p-4 sm:p-5 flex flex-col gap-4 sm:gap-6 overflow-y-auto">
                    <FormField label="Judul Kelas" id="title" required value={values.title} onChange={(e) => handleChange("title", e.target.value)} error={errors.title} />
                    <FormField label="Deskripsi Kelas" id="description" required value={values.description} onChange={(e) => handleChange("description", e.target.value)} error={errors.description} />
                    <SelectField label="Kategori Kelas" id="category" required options={COURSE_CATEGORY_OPTIONS} value={values.category} onChange={(value) => handleChange("category", value)} error={errors.category} />
                    <FormField label="Nama Pengajar" id="instructorName" required value={values.instructorName} onChange={(e) => handleChange("instructorName", e.target.value)} error={errors.instructorName} />
                    <FormField label="Pekerjaan Pengajar" id="instructorJob" required value={values.instructorJob} onChange={(e) => handleChange("instructorJob", e.target.value)} error={errors.instructorJob} />
                    <FormField
                        label="Kantor Pengajar"
                        id="instructorOrganization"
                        required
                        value={values.instructorOrganization}
                        onChange={(e) => handleChange("instructorOrganization", e.target.value)}
                        error={errors.instructorOrganization}
                    />
                    <FormField label="Harga Kelas" id="price" required value={values.price} onChange={(e) => handleChange("price", e.target.value)} error={errors.price} placeholder="Rp.100.000 = 100" />
                </div>
                <div className="p-4 sm:p-5 flex justify-end gap-4 border-t border-border bg-background-primary shrink-0">
                    <Button className="bg-error-background text-error" type="button" onClick={onClose}>
                        Batal
                    </Button>
                    <Button type="submit">Simpan</Button>
                </div>
            </form>
        </dialog>
    );
};

export default CourseFormModalV2;
