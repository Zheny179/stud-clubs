import { z } from 'zod'
import { ENROLLMENT_STATUS } from '../../enum/student-enums.js'
import { AccountSchema } from '../account/account.schema.js'

export const StudentStatusSchema = z.enum(ENROLLMENT_STATUS)

// TODO: декомпазировать
const DateStringSchema = z.iso.datetime()

/**
 * Обучающийся — единственный возможный носитель участия в клубе и источник заявок
 */
const BaseStudentSchema = z.object({
  id: z.uuid(),
  fullName: z.string(),
  /* Учебная группа */
  groupName: z.string().min(10),
  /*  Курс обучения */
  course: z.number().int().min(1).max(6),
  /*  Код и наименование специальности */
  specialtyCode: z.string().min(1),
  email: z.email(),
  phone: z.string().min(11).max(13).optional(),
  /*  Дата начала обучения */
  enrolledAt: DateStringSchema,
  account: AccountSchema.nullable(),
})

/**
 * Обучающийся в данный момент
 */
const EnrolledStudentSchema = BaseStudentSchema.extend({
  status: z.literal('ENROLLED'),
  /* Год завершения обучения */
  graduationYear: z.number().int().nullable().optional(),
  /* Дата прекращения обучения */
  leftAt: DateStringSchema.nullable().optional(),
})

/**
 * Выпушенный обучающийся
 */
const GraduatedStudentSchema = BaseStudentSchema.extend({
  status: z.literal('GRADUATED'),
  graduationYear: z.number().int(),
  leftAt: DateStringSchema,
})

/**
 * Отчисленный обучающийся
 */
const ExpelledStudentSchema = BaseStudentSchema.extend({
  status: z.literal('EXPELLED'),
  graduationYear: z.number().int().nullable().optional(),
  leftAt: DateStringSchema,
})

/**
 * @example
 * StudentSchema.parse({
    id: '550e8400-e29b-41d4-a716-446655440000',
    status: 'ENROLLED',
    fullName: 'Иванов Иван Иванович',
    groupName: 'ИВТ-2024-01',
    course: 2,
    specialtyCode: '09.03.01 Информатика и вычислительная техника',
    email: 'ivanov@university.ru',
    phone: '+79991234567',
    enrolledAt: '2024-09-01T09:00:00Z',
    graduationYear: null,
    leftAt: null,
    account: {
      id: '123e4567-e89b-12d3-a456-426614174000',
      login: 'i.ivanovo',
      status: 'ACTIVE',
      createdAt: '2024-09-01T09:05:00Z',
      lastLoginAt: '2026-12-08T14:30:00Z',
    },
} satisfies z.input<typeof StudentSchema>)
 */
export const StudentSchema = z.discriminatedUnion('status', [
  EnrolledStudentSchema,
  GraduatedStudentSchema,
  ExpelledStudentSchema,
])

export type Student = z.infer<typeof StudentSchema>
