import 'dotenv/config'
import express from 'express'
import { PrismaPg } from '@prisma/adapter-pg'
import { PrismaClient } from '../generated/prisma/client.js'
import { PrismaSettingsProjectRepo } from '../infrastructure/database/repositories/prisma-settings-project.repo.js'
import { CheckHealthUseCase } from '../use-cases/system/check-health.use-case.js'
import { createHealthRouter } from '../presentation/http/health.controller.js'
import { errorHandler } from '../presentation/http/error-handler.js'
import path from 'node:path'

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

const adapter = new PrismaPg({ connectionString: DATABASE_URL })
const prisma = new PrismaClient({ adapter })

const settingsRepo = new PrismaSettingsProjectRepo(prisma)
const checkHealth = new CheckHealthUseCase(settingsRepo)

const app = express()
app.use(express.json())
app.use(express.static(STATIC_PATH))

app.use('/api', createHealthRouter(checkHealth))
app.use(errorHandler)

app.get('*', (_req, res) => {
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
