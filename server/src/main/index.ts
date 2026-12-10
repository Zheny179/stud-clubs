import 'dotenv/config'
import express from 'express'
import { PrismaPg } from '@prisma/adapter-pg'
import { PrismaClient } from '../generated/prisma/client.js'
import { PrismaSettingsProjectRepo } from '../infrastructure/database/repositories/prisma-settings-project.repo.js'
import { PrismaAccountRepo } from '../infrastructure/database/repositories/prisma-account.repo.js'
import { PrismaAssignmentRepo } from '../infrastructure/database/repositories/prisma-assignment.repo.js'
import { BcryptPasswordHasher } from '../infrastructure/security/bcrypt-password-hasher.js'
import { JwtTokenService } from '../infrastructure/security/jwt-token-service.js'
import { createDefaultUnitOfWork } from '../infrastructure/database/prisma-unit-of-work.js'
import { CheckHealthUseCase } from '../use-cases/system/check-health.use-case.js'
import { LoginUseCase } from '../use-cases/auth/login/login.use-case.js'
import { GetCurrentUserUseCase } from '../use-cases/auth/get-current-user/get-current-user.use-case.js'
import { ChangePasswordUseCase } from '../use-cases/auth/change-password/change-password.use-case.js'
import { GetProfileUseCase } from '../use-cases/profile/get-profile/get-profile.use-case.js'
import { UpdateProfileUseCase } from '../use-cases/profile/update-profile/update-profile.use-case.js'
import { createHealthRouter } from '../presentation/http/health.controller.js'
import { createAuthRouter } from '../presentation/http/auth.controller.js'
import { createProfileRouter } from '../presentation/http/profile.controller.js'
import { createAuthMiddleware } from '../presentation/http/middleware/auth.middleware.js'
import { errorHandler } from '../presentation/http/error-handler.js'
import path from 'node:path'
import rateLimit from 'express-rate-limit'
import cors from 'cors'

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 минут
  max: 100, // максимум 100 запросов с одного IP за окно
  standardHeaders: true, // вернуть заголовки RateLimit-*
  legacyHeaders: false,
})

const STATIC_PATH = path.resolve(
  import.meta.dirname,
  '..',
  '..',
  'public',
  'dist'
)

const DATABASE_URL: string = process.env.DATABASE_URL ?? ''
const BUILD_VERSION: string = process.env.BUILD_VERSION ?? '0.0.0'
const PORT: string = process.env.PORT ?? '3000'
const JWT_SECRET: string = process.env.JWT_SECRET ?? 'change-me-in-production'

const adapter = new PrismaPg({ connectionString: DATABASE_URL })
const prisma = new PrismaClient({ adapter })

// Репозитории
const settingsRepo = new PrismaSettingsProjectRepo(prisma)
const accountRepo = new PrismaAccountRepo(prisma)
const assignmentRepo = new PrismaAssignmentRepo(prisma)

// Сервисы безопасности
const passwordHasher = new BcryptPasswordHasher()
const tokenService = new JwtTokenService(JWT_SECRET)

// Unit of Work
const uow = createDefaultUnitOfWork(prisma)

// Use Cases
const checkHealth = new CheckHealthUseCase(settingsRepo)
const loginUseCase = new LoginUseCase(uow, passwordHasher, tokenService)
const getCurrentUserUseCase = new GetCurrentUserUseCase({
  accounts: accountRepo,
  assignments: assignmentRepo,
})
const changePasswordUseCase = new ChangePasswordUseCase(uow, passwordHasher)
const getProfileUseCase = new GetProfileUseCase(accountRepo)
const updateProfileUseCase = new UpdateProfileUseCase(uow)

const app = express()
app.use(cors({}))
app.use(express.json())
app.use('/api', limiter)
app.use(express.static(STATIC_PATH))

// Middleware аутентификации (Б-03): проверяет токен при каждом запросе
app.use('/api', createAuthMiddleware(tokenService, accountRepo))

// Маршруты
app.use('/api', createHealthRouter(checkHealth))
app.use(
  '/api/auth',
  createAuthRouter(loginUseCase, getCurrentUserUseCase, changePasswordUseCase)
)
app.use(
  '/api/me/profile',
  createProfileRouter(getProfileUseCase, updateProfileUseCase)
)

// Обработчик ошибок (должен быть после маршрутов)
app.use(errorHandler)

app.get('*', limiter, (_req, res) => {
  res.sendFile('index.html', { root: STATIC_PATH })
})

const start = async (): Promise<void> => {
  try {
    await settingsRepo.upsert(BUILD_VERSION)
  } catch (err) {
    console.error('Версия сборки не записана, БД недоступна', err)
  }

  app.listen(PORT, () => {
    console.log(`Сервер слушает порт ${PORT}`)
  })
}

void start()
