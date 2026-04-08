import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export type Timestamp = bigint;
export interface Inquiry {
    id: bigint;
    class: Class;
    fullName: string;
    submittedAt: Timestamp;
    email: string;
    courseInterest: CourseInterest;
    message: string;
    phone: string;
}
export interface InquiryInput {
    class: Class;
    fullName: string;
    email: string;
    courseInterest: CourseInterest;
    message: string;
    phone: string;
}
export enum Class {
    dropper = "dropper",
    class11 = "class11",
    class12 = "class12"
}
export enum CourseInterest {
    jeeAdvanced = "jeeAdvanced",
    jeeFoundation = "jeeFoundation",
    jeeMain = "jeeMain"
}
export interface backendInterface {
    listInquiries(): Promise<Array<Inquiry>>;
    submitInquiry(input: InquiryInput): Promise<Inquiry>;
}
