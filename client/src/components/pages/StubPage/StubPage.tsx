interface StubPageProps {
  /** Заголовок страницы из Приложения Д ТЗ. */
  title: string
}

/**
 * Компонент StubPage.
 * @param {StubPageProps} props - Свойства компонента.
 */
function StubPage(props: StubPageProps) {
  const { title } = props

  return (
    <section>
      <h1>{title}</h1>
      <p>В разработке</p>
    </section>
  )
}

export default StubPage
