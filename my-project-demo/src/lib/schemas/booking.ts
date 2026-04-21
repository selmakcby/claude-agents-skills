import { z } from "zod";

const todayStart = (): Date => {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  return d;
};

export const bookingSchema = z
  .object({
    pickupLocation: z
      .string()
      .min(2, "Alış yeri en az 2 karakter olmalıdır."),
    dropoffLocation: z
      .string()
      .min(2, "İade yeri en az 2 karakter olmalıdır."),
    pickupDate: z
      .string()
      .min(1, "Alış tarihi seçiniz.")
      .refine((val) => {
        const selected = new Date(val);
        return selected >= todayStart();
      }, "Alış tarihi geçmişte olamaz."),
    dropoffDate: z
      .string()
      .min(1, "İade tarihi seçiniz."),
  })
  .refine(
    (data) => {
      if (!data.pickupDate || !data.dropoffDate) return true;
      return new Date(data.dropoffDate) > new Date(data.pickupDate);
    },
    {
      message: "İade tarihi, alış tarihinden sonra olmalıdır.",
      path: ["dropoffDate"],
    }
  );

export type BookingFormValues = z.infer<typeof bookingSchema>;

export type BookingFieldErrors = Partial<Record<keyof BookingFormValues, string>>;
