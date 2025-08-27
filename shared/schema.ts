import { sql } from "drizzle-orm";
import { pgTable, text, varchar } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const qrCodes = pgTable("qr_codes", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  targetUrl: text("target_url").notNull(),
  securityPhrase: text("security_phrase").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

// Custom URL validation that accepts URLs without protocol
const urlWithOptionalProtocol = z.string().min(1, "URL is required").transform((url, ctx) => {
  // If URL doesn't start with protocol, add https://
  if (!url.match(/^https?:\/\//)) {
    url = 'https://' + url;
  }
  
  // Validate the final URL
  try {
    new URL(url);
    return url;
  } catch {
    ctx.addIssue({
      code: z.ZodIssueCode.invalid_string,
      validation: "url",
      message: "Please enter a valid URL",
    });
    return z.NEVER;
  }
});

export const insertQrCodeSchema = z.object({
  targetUrl: urlWithOptionalProtocol,
});

export const updateQrCodeSchema = z.object({
  targetUrl: urlWithOptionalProtocol,
  securityPhrase: z.string(),
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type InsertQrCode = z.infer<typeof insertQrCodeSchema>;
export type QrCode = typeof qrCodes.$inferSelect;
export type UpdateQrCode = z.infer<typeof updateQrCodeSchema>;
