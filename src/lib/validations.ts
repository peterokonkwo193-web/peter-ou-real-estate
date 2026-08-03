import { z } from "zod";

export const contactFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your full name")
    .max(80, "Name is too long"),
  email: z.string().trim().min(1, "Email is required").email("Enter a valid email address"),
  phone: z
    .string()
    .trim()
    .min(7, "Enter a valid phone number")
    .max(20, "Phone number is too long")
    .regex(/^[+()0-9\s-]+$/, "Use digits, spaces, + or - only"),
  location: z.string().min(1, "Select a preferred location"),
  budget: z.string().min(1, "Select a budget range"),
  message: z
    .string()
    .trim()
    .min(10, "Tell us a little more about your requirements")
    .max(1000, "Message is too long"),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;

export const newsletterSchema = z.object({
  email: z.string().trim().min(1, "Email is required").email("Enter a valid email address"),
});

export type NewsletterValues = z.infer<typeof newsletterSchema>;

export const inquiryFormSchema = z.object({
  name: z.string().trim().min(2, "Please enter your full name"),
  email: z.string().trim().min(1, "Email is required").email("Enter a valid email address"),
  phone: z
    .string()
    .trim()
    .min(7, "Enter a valid phone number")
    .regex(/^[+()0-9\s-]+$/, "Use digits, spaces, + or - only"),
  inquiryType: z.enum(["View Property", "Book Inspection", "Contact Agent"]),
  message: z.string().trim().max(500, "Message is too long").optional(),
});

export type InquiryFormValues = z.infer<typeof inquiryFormSchema>;

export const searchFiltersSchema = z.object({
  location: z.string(),
  propertyType: z.string(),
  budget: z.string(),
  bedrooms: z.string(),
});
