import { Entity } from './shared/Entity.js'
import { LIMITS } from '@studclubs/shared'
import { randomUUID } from 'node:crypto'

// TODO: Пока что не реализованы типизированные ошибки, они будут потом
// TODO: Сделать документацию JSDoc

interface TagProps {
  id: string
  slug: string
  version: number

  name: string
}

interface CreateTagProps {
  name: string
}

/** @description Entity tag */
export class Tag extends Entity<TagProps> {
  private constructor(tagProps: TagProps) {
    super(tagProps)

    this.checkVersion()
    this.checkName()
  }

  // === Фабрики ===
  /**
   * заглушка
   * @param props заглушка
   */
  public static createNewTag(props: CreateTagProps): Tag {
    return new Tag({
      ...props,
      id: randomUUID(),
      // TODO: Сделать полноченную логику работы и заменить заглушки
      slug: 'заглушка',
      version: 1,
    })
  }

  /**
   * заглушка
   * @param props заглушка
   */
  public static restore(props: TagProps): Tag {
    return new Tag(props)
  }

  // === Геттеры и сеттеры ===
  private get slug(): string {
    return this.props.slug
  }
  private get version(): number {
    return this.props.version
  }
  private get name(): string {
    return this.props.name
  }

  // === checkFunctions ===
  private checkVersion = (): void => {
    if (!(this.version >= 1)) {
      throw new Error('incorrect version tag')
    }
  }

  private checkName = (): void => {
    if (
      !(
        this.name.trim().length >= LIMITS.tag.min &&
        this.name.trim().length <= LIMITS.tag.max
      )
    ) {
      throw new Error('incorrect name tag')
    }
  }
}
