import type { backendInterface, Inquiry, InquiryInput } from "../backend";
import { Class, CourseInterest } from "../backend";

export const mockBackend: backendInterface = {
  listInquiries: async (): Promise<Array<Inquiry>> => [
    {
      id: BigInt(1),
      fullName: "Arjun Sharma",
      email: "arjun.sharma@gmail.com",
      phone: "9876543210",
      class: Class.class12,
      courseInterest: CourseInterest.jeeAdvanced,
      message: "Interested in weekend batch for JEE Advanced preparation.",
      submittedAt: BigInt(Date.now()) * BigInt(1_000_000),
    },
    {
      id: BigInt(2),
      fullName: "Priya Mehta",
      email: "priya.mehta@gmail.com",
      phone: "9988776655",
      class: Class.class11,
      courseInterest: CourseInterest.jeeMain,
      message: "Looking for early start JEE Main batch for my daughter.",
      submittedAt: BigInt(Date.now() - 86400000) * BigInt(1_000_000),
    },
  ],
  submitInquiry: async (input: InquiryInput): Promise<Inquiry> => ({
    id: BigInt(3),
    ...input,
    submittedAt: BigInt(Date.now()) * BigInt(1_000_000),
  }),
};
