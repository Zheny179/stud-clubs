import styles from './SkipLink.module.scss'

interface SkipLinkProps {
  /** Якорная ссылка на основной контент страницы. */
  href?: string
  /** Текст ссылки пропуска. */
  children?: string
}

/**
 * Компонент SkipLink для быстрого перехода с клавиатуры к основному содержимому.
 * @param {SkipLinkProps} props - Свойства компонента.
 */
function SkipLink(props: SkipLinkProps) {
  const { href = '#main-content', children = 'Перейти к содержимому' } = props

  return (
    <a
      className={styles['skip-link']}
      href={href}
    >
      {children}
    </a>
  )
}

export default SkipLink
