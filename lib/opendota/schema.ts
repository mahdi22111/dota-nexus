import { z } from "zod";

/**
 * ساختار پاسخ /api/heroStats در OpenDota.
 * فیلدهای بریکت (مثل "1_pick" تا "8_pick") با passthrough حفظ می‌شوند.
 * هر فیلد ناقص با مقدار پیش‌فرض پر می‌شود تا یک تغییر کوچک در API کل سایت را نشکند.
 */
export const heroStatSchema = z
  .object({
    id: z.number(),
    localized_name: z.string(),
    primary_attr: z.string().default("all"),
    attack_type: z.string().default("Melee"),
    pro_pick: z.number().nonnegative().default(0),
    pro_ban: z.number().nonnegative().default(0),
  })
  .passthrough();

export const heroStatsSchema = z.array(heroStatSchema);
