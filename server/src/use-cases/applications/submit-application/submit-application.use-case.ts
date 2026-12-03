import type { SubmitApplicationInput } from './submit-application.input.js'
import type { SubmitApplicationOutput } from './submit-application.output.js'
import type { UnitOfWork } from '../../ports/unit-of-work.js'
import type { SubmitApplicationRepositories } from './submit-application.repositories.js'

/** */
export class SubmitApplicationUseCase {
  /**
   * заглушка
   * @param uow заглушка
   */
  constructor(
    private readonly uow: UnitOfWork<SubmitApplicationRepositories>
    // TODO: добавить часы
  ) {}

  /**
   * заглушка
   * @param input заглушка
   */
  public async execute(
    input: SubmitApplicationInput
  ): Promise<SubmitApplicationOutput> {
    return this.uow.run(async (repos) => {
      repos.clubs.findById('1234')
      return { ...input }
    })
  }
}
