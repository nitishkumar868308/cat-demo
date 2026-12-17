
export type CourseLevel =
    | "certificate"
    | "diploma"
    | "higher-diploma"
    | "professional";

export interface Course {
    id: string;
    code: string;
    name: string;
    slug: string;
    description: string;
    departmentId: string;
    level: CourseLevel;
    duration: string;
    studyModes: ("full-time" | "part-time" | "online")[];
    tuitionFee: number;
    currency: "KES";
    status: "active" | "draft" | "inactive";
    featured: boolean;
    image: string;
}
