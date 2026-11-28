import { z } from "zod";

export const contactFormSchema = z.object({
  fullName: z.string().min(2, { message: "Name must be at least 2 characters / नाम कम से कम 2 अक्षरों का होना चाहिए" }),
  businessName: z.string().min(2, { message: "Business name is required / बिज़नेस का नाम आवश्यक है" }),
  businessCategory: z.string().min(2, { message: "Please specify your category / कृपया बिज़नेस श्रेणी चुनें" }),
  city: z.string().min(2, { message: "City or location is required / शहर या लोकेशन का नाम दें" }),
  phone: z
    .string()
    .min(10, { message: "Valid 10-digit mobile number required / मान्य 10 अंकों का मोबाइल नंबर दें" })
    .regex(/^[0-9+() -]{10,15}$/, { message: "Invalid phone number format" }),
  serviceRequired: z.string().min(1, { message: "Please select a service / सेवा का चयन करें" }),
  existingWebsite: z.string().optional(),
  message: z.string().min(5, { message: "Please share brief requirements / अपनी ज़रूरत का संक्षिप्त विवरण दें" }),
  honeypot: z.string().max(0, { message: "Bot detected" }), // anti-spam
});

export type ContactFormData = z.infer<typeof contactFormSchema>;
