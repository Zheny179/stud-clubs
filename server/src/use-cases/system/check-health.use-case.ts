import type { CheckHealthInput } from './check-health.input.js'
import type { CheckHealthOutput } from './check-health.output.js'
import type { SettingsProjectRepo } from '../ports/SettingsProject.repo.js'
import { BuildVersionInvalidError } from '../errors/BuildVersionInvalidError.js'
import { SettingsNotFoundError } from '../errors/SettingsNotFoundError.js'
import { DatabaseUnavailableError } from '../errors/DatabaseUnavailableError.js'

// TODO: сделать полноченное подключение
interface SettingsProject {
  buildVersion: string
}

/** */
export class CheckHealthUseCase {
  /**
   * заглушка
   * @param settingsProjectRepo заглушка
   */
  constructor(private readonly settingsProjectRepo: SettingsProjectRepo) {}

  /**
   * заглушка
   * @param input заглушка
   */
  public async execute(input: CheckHealthInput): Promise<CheckHealthOutput> {
    let settingsProject: SettingsProject | null

    try {
      settingsProject = await this.settingsProjectRepo.read()
    } catch {
      throw new DatabaseUnavailableError()
    }

    if (settingsProject === null) {
      throw new SettingsNotFoundError()
    }

    if (input.buildVersion !== settingsProject.buildVersion) {
      throw new BuildVersionInvalidError()
    }

    return { state: 'Ok' }
  }
}
