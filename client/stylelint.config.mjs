/** @type {import('stylelint').Config} */
export default {
  // Наследование готовых наборов правил
  extends: [
    'stylelint-config-standard-scss', // Стандартные правила для SCSS (уже включает postcss-scss)
    'stylelint-config-recess-order', // Сортировка свойств (по методологии Recess/Bootstrap)
  ],

  // Пользовательские исключения и настройки правил
  rules: {
    // Селектор BEM: поддерживает стандартный BEM (block__elem--mod), а также утилиты .is-*, .js-*, .no-*
    'selector-class-pattern': [
      '^(^[a-z0-9]+(-[a-z0-9]+)*(__[a-z0-9]+(-[a-z0-9]+)*)?(--[a-z0-9]+(-[a-z0-9]+)*)?$)|(^(is|js|no)-[a-z0-9]+(-[a-z0-9]+)*$)',
      {
        severity: 'error',
        message:
          'Класс должен соответствовать BEM (block__elem--mod) или быть системным флагом (.is-active, .js-click)',
      },
    ],

    // Отключаем требование о порядке специфичности для удобства вложенности в BEM
    'no-descending-specificity': null,

    // Разрешаем пустые блоки правил (например, для заготовок классов)
    'block-no-empty': null,

    // Разрешаем склеивание BEM-классов через амперсанд (&__element)
    'scss/selector-no-union-class-name': null,

    // Ограничиваем максимальный уровень вложенности в SCSS
    'max-nesting-depth': [
      4,
      {
        ignore: ['blockless-at-rules', 'pseudo-classes'],
      },
    ],

    // Разрешаем дубли с вендорными префиксами (-webkit-)
    'declaration-block-no-duplicate-properties': [
      true,
      {
        ignore: ['consecutive-duplicates-with-different-syntaxes'],
      },
    ],

    // Разрешаем :global (полезно в CSS Modules для стилизации сторонних библиотек)
    'selector-pseudo-class-no-unknown': [
      true,
      {
        ignorePseudoClasses: ['global'],
      },
    ],

    // ДИ-01: запрет числовых значений размеров/отступов/радиусов без дизайн-токенов (исключения: 0, 1px, %, 1em, 100dvh/vw)
    'declaration-property-value-disallowed-list': [
      {
        '/^(padding|margin|gap|row-gap|column-gap|inset|top|right|bottom|left|width|min-width|max-width|height|min-height|max-height|border-radius|font-size|outline-offset|border-width)$/':
          [
            '/(?<!var\\(--[\\w-]+,\\s*)(?:^|\\s)(?!0(?:\\s|$)|1px(?:\\s|$)|1em(?:\\s|$)|100(?:vh|vw|dvh|dvw)(?:\\s|$)|-?\\d+(?:\\.\\d+)?%(?:\\s|$))-?\\d+(?:\\.\\d+)?(?:px|rem|em|vw|vh|dvh|dvw|ch|ex)(?:\\s|$)/',
          ],
      },
      {
        severity: 'error',
        message:
          'Магические числа запрещены (ДИ-01). Используйте дизайн-токены var(--...) (разрешены только 0, 1px и %)',
      },
    ],
  },

  // В папках определения токенов и хелперов разрешены базовые значения
  overrides: [
    {
      files: ['**/tokens/**/*.scss', '**/helpers/**/*.scss'],
      rules: {
        'declaration-property-value-disallowed-list': null,
      },
    },
  ],

  // Исключаемые папки
  ignoreFiles: ['node_modules/**/*', 'dist/**/*'],
}
