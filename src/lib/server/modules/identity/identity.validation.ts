import { z } from "zod";

const requestIdSchema = z.string().uuid();
const nameSchema = z.string().trim().min(2).max(80);

export const ninVerificationSchema = z.object({
  requestId: requestIdSchema,
  firstName: nameSchema,
  middleName: z.string().trim().max(80).optional(),
  lastName: nameSchema,
  dateOfBirth: z.string().date(),
  nin: z.string().trim().regex(/^\d{11}$/, "NIN must contain exactly 11 digits"),
  consentAccepted: z.literal(true)
});

export const organisationVerificationSchema = z.object({
  requestId: requestIdSchema,
  customerType: z.enum(["COMPANY", "INSTITUTION"]),
  organisationName: z.string().trim().min(2).max(160),
  registrationNumber: z.string().trim().max(80).optional(),
  representativeFirstName: nameSchema,
  representativeLastName: nameSchema,
  consentAccepted: z.literal(true)
});

export type NinVerificationInput = z.infer<typeof ninVerificationSchema>;
export type OrganisationVerificationInput = z.infer<typeof organisationVerificationSchema>;
