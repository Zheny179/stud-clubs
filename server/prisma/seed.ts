import 'dotenv/config'
import { PrismaClient } from '../src/generated/prisma/client.js'
import { PrismaPg } from '@prisma/adapter-pg'
import { Pool } from 'pg'
import bcrypt from 'bcryptjs'

const PASSWORD_SEED = process.env.PASSWORD_SEED ?? ''

const pool = new Pool({ connectionString: process.env.DATABASE_URL })
const adapter = new PrismaPg(pool)
const prisma = new PrismaClient({ adapter })

/**
 * Демонстрационный набор данных
 * Повторная загрузка не создаёт дублей (используется upsert)
 */
async function main(): Promise<void> {
  console.log('Начало загрузки демонстрационного набора...')

  // Хешируем пароль один раз для всех учётных записей
  if (PASSWORD_SEED === '') {
    throw new Error('PASSWORD_SEED отсутвует')
  }
  const passwordHash = await bcrypt.hash(PASSWORD_SEED, 10)

  // ============= Категории (справочник) =============
  console.log('Создание категорий...')

  const categories = await Promise.all([
    prisma.category.upsert({
      where: { slug: 'tehnicheskaya' },
      update: {},
      create: {
        id: 'a1c4e7b2-3d58-4f19-9c06-8b2e5d7a1f43',
        name: 'Техническая',
        slug: 'tehnicheskaya',
        description: 'Робототехника, программирование, электроника',
        color: 'blue',
      },
    }),
    prisma.category.upsert({
      where: { slug: 'tvorcheskaya' },
      update: {},
      create: {
        id: 'b2d5f8c3-4e69-4a20-8d17-9c3f6e8b2a54',
        name: 'Творческая',
        slug: 'tvorcheskaya',
        description: 'Театр, музыка, изобразительное искусство',
        color: 'purple',
      },
    }),
    prisma.category.upsert({
      where: { slug: 'sportivnaya' },
      update: {},
      create: {
        id: 'c3e6a9d4-5f70-4b31-9e28-0d4a7f9c3b65',
        name: 'Спортивная',
        slug: 'sportivnaya',
        description: 'Спорт, физическая культура, туризм',
        color: 'green',
      },
    }),
    prisma.category.upsert({
      where: { slug: 'nauchnaya' },
      update: {},
      create: {
        id: 'd4f7b0e5-6a81-4c42-af39-1e5b8a0d4c76',
        name: 'Научная',
        slug: 'nauchnaya',
        description: 'Исследовательская деятельность, конференции',
        color: 'orange',
      },
    }),
    prisma.category.upsert({
      where: { slug: 'volonterskaya' },
      update: {},
      create: {
        id: 'e5a8c1f6-7b92-4d53-3a40-2f6c9b1e5d87',
        name: 'Волонтёрская',
        slug: 'volonterskaya',
        description: 'Социальные проекты, помощь обществу',
        color: 'red',
      },
    }),
  ])

  const [
    catTehnicheskaya,
    catTvorchskaya,
    catSportivnaya,
    catNauchnaya,
    catVolonterskaya,
  ] = categories

  // ============= Клубы (в разных состояниях) =============
  console.log('Создание клубов...')

  const clubs = await Promise.all([
    prisma.club.upsert({
      where: { slug: 'robototehnika' },
      update: {},
      create: {
        id: 'c47a1f90-3e82-4b16-8d05-7f2a9e3b1c60',
        slug: 'robototehnika',
        name: 'Робототехника',
        categoryId: catTehnicheskaya.id,
        status: 'RECRUITING',
      },
    }),
    prisma.club.upsert({
      where: { slug: 'programmirovanie' },
      update: {},
      create: {
        id: 'd58b2a01-4f93-4c27-9e16-8a3b0f4c2d71',
        slug: 'programmirovanie',
        name: 'Программирование',
        categoryId: catTehnicheskaya.id,
        status: 'ACTIVE',
      },
    }),
    prisma.club.upsert({
      where: { slug: 'teatr' },
      update: {},
      create: {
        id: '2c94ae89-5d17-4f30-8a68-3e8a7c9d1b52',
        slug: 'teatr',
        name: 'Театральная студия',
        categoryId: catTvorchskaya.id,
        status: 'ACTIVE',
      },
    }),
    prisma.club.upsert({
      where: { slug: 'futbol' },
      update: {},
      create: {
        id: '3d05bf90-6e28-4a41-9b79-4f9b8d0e2c63',
        slug: 'futbol',
        name: 'Футбольный клуб',
        categoryId: catSportivnaya.id,
        status: 'SUSPENDED',
      },
    }),
    prisma.club.upsert({
      where: { slug: 'nauchnoe-obschestvo' },
      update: {},
      create: {
        id: '4e16ca01-7f39-4b52-8c80-5a0c9b1e3f74',
        slug: 'nauchnoe-obschestvo',
        name: 'Научное общество',
        categoryId: catNauchnaya.id,
        status: 'RECRUITING',
      },
    }),
    prisma.club.upsert({
      where: { slug: 'volonterskij-otryad' },
      update: {},
      create: {
        id: '5f27db12-8a40-4c63-9d91-6b1d0c2f4a85',
        slug: 'volonterskij-otryad',
        name: 'Волонтёрский отряд',
        categoryId: catVolonterskaya.id,
        status: 'ARCHIVED',
      },
    }),
  ])

  const [clubRobototehnika, clubProgrammirovanie] = clubs

  // ============= Обучающиеся (15+) =============
  console.log('Создание обучающихся...')

  const students = await Promise.all([
    // Иванов Иван — будет студентом с ролью STUDENT
    prisma.student.upsert({
      where: { id: '3f1a9c2e-7b41-4d58-9a0e-2c6f8d1b4e77' },
      update: {},
      create: {
        id: '3f1a9c2e-7b41-4d58-9a0e-2c6f8d1b4e77',
        lastName: 'Иванов',
        firstName: 'Иван',
        patronymic: 'Иванович',
        groupName: '2307',
        course: 4,
        specialtyCode: '44.02.06 Профессиональное обучение (по отраслям)',
        email: 'ivanov.ii@studclubs.example',
        phone: '+7 900 000-00-01',
        enrolledAt: new Date('2023-09-01'),
        studyStatus: 'ENROLLED',
      },
    }),
    // Петров Пётр — будет руководителем-студентом
    prisma.student.upsert({
      where: { id: '4a2b9d3f-8c52-4e69-ab1f-3d7a9e2c5f88' },
      update: {},
      create: {
        id: '4a2b9d3f-8c52-4e69-ab1f-3d7a9e2c5f88',
        lastName: 'Петров',
        firstName: 'Пётр',
        patronymic: 'Петрович',
        groupName: '2206',
        course: 5,
        specialtyCode: '44.02.06 Профессиональное обучение (по отраслям)',
        email: 'petrov.pp@studclubs.example',
        phone: '+7 900 000-00-02',
        enrolledAt: new Date('2022-09-01'),
        studyStatus: 'ENROLLED',
      },
    }),
    prisma.student.upsert({
      where: { id: '5b3c0e4a-9d63-4f70-bc2a-4e8b0f3d6a99' },
      update: {},
      create: {
        id: '5b3c0e4a-9d63-4f70-bc2a-4e8b0f3d6a99',
        lastName: 'Сидоров',
        firstName: 'Сидор',
        patronymic: 'Сидорович',
        groupName: '2307',
        course: 4,
        specialtyCode: '44.02.06 Профессиональное обучение (по отраслям)',
        email: 'sidorov.ss@studclubs.example',
        phone: '+7 900 000-00-03',
        enrolledAt: new Date('2023-09-01'),
        studyStatus: 'ENROLLED',
      },
    }),
    prisma.student.upsert({
      where: { id: '6c4d1f5b-0e74-4a81-cd3b-5f9c1a4e7b00' },
      update: {},
      create: {
        id: '6c4d1f5b-0e74-4a81-cd3b-5f9c1a4e7b00',
        lastName: 'Кузнецова',
        firstName: 'Анна',
        patronymic: 'Александровна',
        groupName: '2308',
        course: 4,
        specialtyCode: '44.02.06 Профессиональное обучение (по отраслям)',
        email: 'kuznetsova.aa@studclubs.example',
        phone: '+7 900 000-00-04',
        enrolledAt: new Date('2023-09-01'),
        studyStatus: 'ENROLLED',
      },
    }),
    prisma.student.upsert({
      where: { id: '7d5e2a6c-1f85-4b92-de4c-6a0d2b5f8c11' },
      update: {},
      create: {
        id: '7d5e2a6c-1f85-4b92-de4c-6a0d2b5f8c11',
        lastName: 'Смирнов',
        firstName: 'Алексей',
        patronymic: 'Николаевич',
        groupName: '2307',
        course: 4,
        specialtyCode: '44.02.06 Профессиональное обучение (по отраслям)',
        email: 'smirnov.an@studclubs.example',
        phone: '+7 900 000-00-05',
        enrolledAt: new Date('2023-09-01'),
        studyStatus: 'ENROLLED',
      },
    }),
    prisma.student.upsert({
      where: { id: '8e6f3b7d-2a96-4c03-ef5d-7b1e3c6a9d22' },
      update: {},
      create: {
        id: '8e6f3b7d-2a96-4c03-ef5d-7b1e3c6a9d22',
        lastName: 'Попова',
        firstName: 'Мария',
        patronymic: 'Сергеевна',
        groupName: '2309',
        course: 4,
        specialtyCode: '44.02.06 Профессиональное обучение (по отраслям)',
        email: 'popova.ms@studclubs.example',
        phone: '+7 900 000-00-06',
        enrolledAt: new Date('2023-09-01'),
        studyStatus: 'ENROLLED',
      },
    }),
    prisma.student.upsert({
      where: { id: '9f7a4c8e-3b07-4d14-af6e-8c2e4d7b0e33' },
      update: {},
      create: {
        id: '9f7a4c8e-3b07-4d14-af6e-8c2e4d7b0e33',
        lastName: 'Васильев',
        firstName: 'Дмитрий',
        patronymic: 'Владимирович',
        groupName: '2307',
        course: 4,
        specialtyCode: '44.02.06 Профессиональное обучение (по отраслям)',
        email: 'vasilev.dv@studclubs.example',
        phone: '+7 900 000-00-07',
        enrolledAt: new Date('2023-09-01'),
        studyStatus: 'ENROLLED',
      },
    }),
    prisma.student.upsert({
      where: { id: '0a8b5d9f-4c18-4e25-ab7f-9d3e5c8c1f44' },
      update: {},
      create: {
        id: '0a8b5d9f-4c18-4e25-ab7f-9d3e5c8c1f44',
        lastName: 'Павлова',
        firstName: 'Елена',
        patronymic: 'Андреевна',
        groupName: '2308',
        course: 4,
        specialtyCode: '44.02.06 Профессиональное обучение (по отраслям)',
        email: 'pavlova.ea@studclubs.example',
        phone: '+7 900 000-00-08',
        enrolledAt: new Date('2023-09-01'),
        studyStatus: 'ENROLLED',
      },
    }),
    prisma.student.upsert({
      where: { id: '1b9c6e0a-5d29-4f36-bc8a-0e4f6d9e2a55' },
      update: {},
      create: {
        id: '1b9c6e0a-5d29-4f36-bc8a-0e4f6d9e2a55',
        lastName: 'Семёнов',
        firstName: 'Игорь',
        patronymic: 'Олегович',
        groupName: '2307',
        course: 4,
        specialtyCode: '44.02.06 Профессиональное обучение (по отраслям)',
        email: 'semenov.io@studclubs.example',
        phone: '+7 900 000-00-09',
        enrolledAt: new Date('2023-09-01'),
        studyStatus: 'ENROLLED',
      },
    }),
    prisma.student.upsert({
      where: { id: '2c0d7f1b-6e30-4a47-cd9b-1f5a7e0c3b66' },
      update: {},
      create: {
        id: '2c0d7f1b-6e30-4a47-cd9b-1f5a7e0c3b66',
        lastName: 'Голубева',
        firstName: 'Ольга',
        patronymic: 'Викторовна',
        groupName: '2309',
        course: 4,
        specialtyCode: '44.02.06 Профессиональное обучение (по отраслям)',
        email: 'golubeva.ov@studclubs.example',
        phone: '+7 900 000-00-10',
        enrolledAt: new Date('2023-09-01'),
        studyStatus: 'ENROLLED',
      },
    }),
    prisma.student.upsert({
      where: { id: '3d1e8a2c-7f41-4b58-de0c-2a6b8f1d4c77' },
      update: {},
      create: {
        id: '3d1e8a2c-7f41-4b58-de0c-2a6b8f1d4c77',
        lastName: 'Козлов',
        firstName: 'Андрей',
        patronymic: 'Петрович',
        groupName: '2307',
        course: 4,
        specialtyCode: '44.02.06 Профессиональное обучение (по отраслям)',
        email: 'kozlov.ap@studclubs.example',
        phone: '+7 900 000-00-11',
        enrolledAt: new Date('2023-09-01'),
        studyStatus: 'ENROLLED',
      },
    }),
    prisma.student.upsert({
      where: { id: '4e2f9b3d-8a52-4c69-ef1d-3b7c9a2e5d88' },
      update: {},
      create: {
        id: '4e2f9b3d-8a52-4c69-ef1d-3b7c9a2e5d88',
        lastName: 'Лебедева',
        firstName: 'Татьяна',
        patronymic: 'Ивановна',
        groupName: '2308',
        course: 4,
        specialtyCode: '44.02.06 Профессиональное обучение (по отраслям)',
        email: 'lebedeva.ti@studclubs.example',
        phone: '+7 900 000-00-12',
        enrolledAt: new Date('2023-09-01'),
        studyStatus: 'ENROLLED',
      },
    }),
    prisma.student.upsert({
      where: { id: '5f3a0c4e-9b63-4d70-fa2e-4c8d0b3f6e99' },
      update: {},
      create: {
        id: '5f3a0c4e-9b63-4d70-fa2e-4c8d0b3f6e99',
        lastName: 'Новиков',
        firstName: 'Сергей',
        patronymic: 'Александрович',
        groupName: '2307',
        course: 4,
        specialtyCode: '44.02.06 Профессиональное обучение (по отраслям)',
        email: 'novikov.sa@studclubs.example',
        phone: '+7 900 000-00-13',
        enrolledAt: new Date('2023-09-01'),
        studyStatus: 'ENROLLED',
      },
    }),
    prisma.student.upsert({
      where: { id: '6a4b1d5f-0c74-4e81-ab3f-5d9e1c4a7f00' },
      update: {},
      create: {
        id: '6a4b1d5f-0c74-4e81-ab3f-5d9e1c4a7f00',
        lastName: 'Морозова',
        firstName: 'Наталья',
        patronymic: 'Дмитриевна',
        groupName: '2309',
        course: 4,
        specialtyCode: '44.02.06 Профессиональное обучение (по отраслям)',
        email: 'morozova.nd@studclubs.example',
        phone: '+7 900 000-00-14',
        enrolledAt: new Date('2023-09-01'),
        studyStatus: 'ENROLLED',
      },
    }),
    prisma.student.upsert({
      where: { id: '7b5c2e6a-1d85-4f92-bc4a-6e0f2d5b8a11' },
      update: {},
      create: {
        id: '7b5c2e6a-1d85-4f92-bc4a-6e0f2d5b8a11',
        lastName: 'Волков',
        firstName: 'Максим',
        patronymic: 'Сергеевич',
        groupName: '2307',
        course: 4,
        specialtyCode: '44.02.06 Профессиональное обучение (по отраслям)',
        email: 'volkov.ms@studclubs.example',
        phone: '+7 900 000-00-15',
        enrolledAt: new Date('2023-09-01'),
        studyStatus: 'ENROLLED',
      },
    }),
    // Выпущенный студент (для демонстрации каскадных операций)
    prisma.student.upsert({
      where: { id: '8c6d3f7b-2e96-4a03-cd5b-7f1a3e6c9b22' },
      update: {},
      create: {
        id: '8c6d3f7b-2e96-4a03-cd5b-7f1a3e6c9b22',
        lastName: 'Соколов',
        firstName: 'Артём',
        patronymic: 'Николаевич',
        groupName: '2105',
        course: 6,
        specialtyCode: '44.02.06 Профессиональное обучение (по отраслям)',
        email: 'sokolov.an@studclubs.example',
        phone: '+7 900 000-00-16',
        enrolledAt: new Date('2021-09-01'),
        studyStatus: 'GRADUATED',
        graduationYear: 2025,
        leftAt: new Date('2025-06-30'),
      },
    }),
  ])

  const [studentIvanov, studentPetrov] = students

  // ============= Сотрудники =============
  console.log('Создание сотрудников...')

  const employees = await Promise.all([
    // Администратор
    prisma.employee.upsert({
      where: { id: '1b93fd78-4c06-4e39-b057-2d7f6b8c0e41' },
      update: {},
      create: {
        id: '1b93fd78-4c06-4e39-b057-2d7f6b8c0e41',
        lastName: 'Сидоров',
        firstName: 'Алексей',
        patronymic: 'Петрович',
        position: 'Заместитель директора по ВР',
        department: 'Отдел воспитательной работы',
        email: 'sidorov.ap@studclubs.example',
        phone: '+7 900 000-00-30',
        isWorking: true,
        isAdmin: true,
      },
    }),
    // Руководитель-сотрудник (Петрова М.С.)
    prisma.employee.upsert({
      where: { id: '8b2d4e11-0c93-4a7f-b5e2-91d3a6f0c845' },
      update: {},
      create: {
        id: '8b2d4e11-0c93-4a7f-b5e2-91d3a6f0c845',
        lastName: 'Петрова',
        firstName: 'Мария',
        patronymic: 'Сергеевна',
        position: 'Педагог-организатор',
        department: 'Отдел воспитательной работы',
        email: 'petrova.ms@studclubs.example',
        phone: '+7 900 000-00-20',
        isWorking: true,
        isAdmin: false,
      },
    }),
    prisma.employee.upsert({
      where: { id: '9c3e5f22-1d04-4f40-c168-3e8a7b9d1f52' },
      update: {},
      create: {
        id: '9c3e5f22-1d04-4f40-c168-3e8a7b9d1f52',
        lastName: 'Кузнецов',
        firstName: 'Игорь',
        patronymic: 'Владимирович',
        position: 'Методист',
        department: 'Учебный отдел',
        email: 'kuznetsov.iv@studclubs.example',
        phone: '+7 900 000-00-21',
        isWorking: true,
        isAdmin: false,
      },
    }),
  ])

  const [employeeAdmin, employeeLeader] = employees

  // ============= Назначения руководителей =============
  console.log('Создание назначений руководителей...')

  await Promise.all([
    // Петрова М.С. — руководитель клуба "Робототехника"
    prisma.leaderAssignment.upsert({
      where: { id: '0a82ec67-3b95-4d28-af46-1c6e5a7b9d30' },
      update: {},
      create: {
        id: '0a82ec67-3b95-4d28-af46-1c6e5a7b9d30',
        clubId: clubRobototehnika.id,
        subjectType: 'EMPLOYEE',
        employeeId: employeeLeader.id,
        grantedByEmployeeId: employeeAdmin.id,
      },
    }),
    // Петров П.П. (студент) — руководитель клуба "Программирование"
    prisma.leaderAssignment.upsert({
      where: { id: '1b93fd79-5d17-4f50-d279-4f9b8c0e2a63' },
      update: {},
      create: {
        id: '1b93fd79-5d17-4f50-d279-4f9b8c0e2a63',
        clubId: clubProgrammirovanie.id,
        subjectType: 'STUDENT',
        studentId: studentPetrov.id,
        grantedByEmployeeId: employeeAdmin.id,
      },
    }),
  ])

  // ============= Учётные записи =============
  console.log('Создание учётных записей...')

  await Promise.all([
    // Студент (роль STUDENT)
    prisma.userAccount.upsert({
      where: { login: 'ivanov.ii' },
      update: {},
      create: {
        id: 'd05b7c34-91ae-4f28-b6d1-3e8a0c57f912',
        ownerType: 'STUDENT',
        studentId: studentIvanov.id,
        login: 'ivanov.ii',
        passwordHash,
        status: 'ACTIVE',
      },
    }),
    // Студент-руководитель (роль LEADER)
    prisma.userAccount.upsert({
      where: { login: 'petrov.pp' },
      update: {},
      create: {
        id: 'e16c8d45-02bf-4a39-c7e2-4f9b1d68a023',
        ownerType: 'STUDENT',
        studentId: studentPetrov.id,
        login: 'petrov.pp',
        passwordHash,
        status: 'ACTIVE',
      },
    }),
    // Сотрудник-руководитель (роль LEADER)
    prisma.userAccount.upsert({
      where: { login: 'petrova.ms' },
      update: {},
      create: {
        id: 'f71d9b56-2a84-4c17-9e35-0b5d4f6a8c29',
        ownerType: 'EMPLOYEE',
        employeeId: employeeLeader.id,
        login: 'petrova.ms',
        passwordHash,
        status: 'ACTIVE',
      },
    }),
    // Администратор (роль ADMIN)
    prisma.userAccount.upsert({
      where: { login: 'sidorov.ap' },
      update: {},
      create: {
        id: 'a82e0c67-3b95-4d28-af46-1c6e5a7b9d30',
        ownerType: 'EMPLOYEE',
        employeeId: employeeAdmin.id,
        login: 'sidorov.ap',
        passwordHash,
        status: 'ACTIVE',
      },
    }),
  ])

  console.log('Демонстрационный набор загружен успешно!')
  console.log('')
  console.log('Статистика:')
  console.log(`   • Категорий: ${categories.length}`)
  console.log(`   • Клубов: ${clubs.length}`)
  console.log(`   • Обучающихся: ${students.length}`)
  console.log(`   • Сотрудников: ${employees.length}`)
  console.log('')
}

main()
  .catch((e) => {
    console.error('Ошибка при загрузке демонстрационного набора:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
    await pool.end()
  })
