import { Entity } from './shared/Entity.js'
import { randomUUID } from 'node:crypto'

// TODO: Пока что не реализованы типизированные ошибки, они будут потом
// TODO: Сделать документацию JSDoc

interface CategoryProps {
  id: string
  slug: string
  version: number

  name: string
  description?: string
  /** @description hex код цвета */
  color: string
}

interface CreateCategoryProps {
  name: string
  description?: string
  color: string
}

/** @description Entity category */
export class Category extends Entity<CategoryProps> {
  private constructor(categoryProps: CategoryProps) {
    super(categoryProps)

    this.checkVersion()

    this.checkName()
    this.checkDescription()
  }

  // === Фабрики ===
  /**
   * заглушка
   * @param props заглушка
   */
  public static createNewCategory(props: CreateCategoryProps): Category {
    return new Category({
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
  public static restore(props: CategoryProps): Category {
    return new Category(props)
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
  private get description(): string | undefined {
    return this.props.description
  }
  private get color(): string {
    return this.props.color
  }

  // === checkFunctions ===
  private checkVersion = (): void => {
    if (!(this.version >= 1)) {
      throw new Error('incorrect version category')
    }
  }

  private checkName = (): void => {
    // TODO: Добавить LIMITS.categoryName
    if (!(this.name.trim().length > 0)) {
      throw new Error('incorrect name category')
    }
  }

  private checkDescription = (): void => {
    if (this.description === undefined) {
      return
    }
    // TODO: Добавить LIMITS.categoryDescription
    if (!(this.description.trim().length > 0)) {
      throw new Error('incorrect description category')
    }
  }
}
