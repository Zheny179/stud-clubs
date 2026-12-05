import { Entity } from './shared/Entity.js'

// TODO: Пока что не реализованы типизированные ошибки, они будут потом

interface SettingsProjectProps {
  id: string
  /** @description Версия сборки приложения */
  buildVersion: string
  updatedAt: Date
}

interface CreateSettingsProjectProps {
  buildVersion: string
}

/** @description Entity settingsProject — служебные параметры приложения */
export class SettingsProject extends Entity<SettingsProjectProps> {
  private constructor(settingsProjectProps: SettingsProjectProps) {
    super(settingsProjectProps)

    this.checkId()
    this.checkBuildVersion()
  }

  // === Фабрики ===
  /**
   * заглушка
   * @param props заглушка
   */
  public static createNewSettingsProject(
    props: CreateSettingsProjectProps
  ): SettingsProject {
    return new SettingsProject({ ...props, id: '1', updatedAt: new Date() })
  }

  /**
   * заглушка
   * @param props заглушка
   */
  public static restore(props: SettingsProjectProps): SettingsProject {
    return new SettingsProject(props)
  }

  // === Геттеры ===
  /** получить версию билда проекта */
  public get buildVersion(): string {
    return this.props.buildVersion
  }
  /** получить время обнавления настроек проекта */
  public get updatedAt(): Date {
    return this.props.updatedAt
  }

  // === checkFunctions ===
  private checkId = (): void => {
    if (this.id !== '1') {
      throw new Error('incorrect id settingsProject')
    }
  }

  private checkBuildVersion = (): void => {
    // TODO: Добавить проверку формата semver
    if (!(this.buildVersion.trim().length > 0)) {
      throw new Error('incorrect buildVersion settingsProject')
    }
  }
}
