import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface PortfolioProject {
    id: bigint;
    title: string;
    description: string;
    imageUrl: string;
    category: string;
    location: string;
}
export interface ContactInquiry {
    id: bigint;
    projectType: string;
    name: string;
    email: string;
    message: string;
    timestamp: bigint;
    phone: string;
}
export interface Testimonial {
    id: bigint;
    clientName: string;
    quote: string;
    rating: bigint;
    location: string;
    project: string;
}
export interface backendInterface {
    getAllContactInquiries(): Promise<Array<ContactInquiry>>;
    getAllPortfolioProjects(): Promise<Array<PortfolioProject>>;
    getAllTestimonials(): Promise<Array<Testimonial>>;
    submitContactInquiry(name: string, email: string, phone: string, message: string, projectType: string): Promise<bigint>;
}
