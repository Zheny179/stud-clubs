import { z } from 'zod';

/** Тело запроса SettingsProject */
export const settingsProjectSchema = z.object({
  buildVersion: z.string(),
});

/** Успешный ответ 200 */
export const healthStatusSchema = z.object({
  state: z.literal('Ok'),
});

/** Ответ с ошибкой 400 / 500 */
export const errorResponseSchema = z.object({
  message: z.string(),
});

/** Типизация для известных сообщений об ошибках */
export const knownErrorResponseSchema = z.object({
  message: z.enum([
    'Error invalid buildVersion',
    'Error connecting to DB',
    'Error unknown',
  ]),
});

export type SettingsProject = z.infer<typeof settingsProjectSchema>;
export type HealthStatus = z.infer<typeof healthStatusSchema>;
export type ErrorResponse = z.infer<typeof errorResponseSchema>;
export type knownErrorResponse = z.infer<typeof knownErrorResponseSchema>;
