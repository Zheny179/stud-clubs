import type { PrismaClient } from '../../generated/prisma/client.js'
import type { UnitOfWork } from '../../use-cases/ports/unit-of-work.js'
import type { AccountRepo } from '../../use-cases/ports/account.repo.js'
import type { AssignmentRepo } from '../../use-cases/ports/assignment.repo.js'
import type { AuditRepo } from '../../use-cases/ports/audit.repo.js'
import type { StudentRepo } from '../../use-cases/ports/student.repo.js'
import { PrismaAccountRepo } from '../database/repositories/prisma-account.repo.js'
import { PrismaAssignmentRepo } from '../database/repositories/prisma-assignment.repo.js'
import { PrismaAuditRepo } from '../database/repositories/prisma-audit.repo.js'
import { PrismaStudentRepo } from '../database/repositories/prisma-student.repo.js'

/**
 * Тип репозиториев, доступных в транзакции
 */
export interface TransactionRepositories {
  accounts: AccountRepo
  assignments: AssignmentRepo
  audit: AuditRepo
  students: StudentRepo
}

/**
 * Реализация UnitOfWork на Prisma Interactive Transactions
 */
export class PrismaUnitOfWork<
  TRepos extends TransactionRepositories,
> implements UnitOfWork<TRepos> {
  /**
   * конструктор
   * @param db PrismaClient
   * @param reposFactory функция, создающая репозитории для транзакции
   */
  constructor(
    private readonly db: PrismaClient,
    private readonly reposFactory: (tx: PrismaClient) => TRepos
  ) {}

  /**
   * Выполняет работу в транзакции
   * @param work функция, выполняющая операции с репозиториями
   */
  public async run<TResult>(
    work: (repos: TRepos) => Promise<TResult>
  ): Promise<TResult> {
    return this.db.$transaction(async (tx) => {
      const repos = this.reposFactory(tx as unknown as PrismaClient)
      return work(repos)
    })
  }
}

/**
 * Создаёт UnitOfWork с репозиториями по умолчанию
 * @param db PrismaClient
 */
export const createDefaultUnitOfWork = (
  db: PrismaClient
): PrismaUnitOfWork<TransactionRepositories> => {
  return new PrismaUnitOfWork(db, (tx) => ({
    accounts: new PrismaAccountRepo(tx),
    assignments: new PrismaAssignmentRepo(tx),
    audit: new PrismaAuditRepo(tx),
    students: new PrismaStudentRepo(tx),
  }))
}
