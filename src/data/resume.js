/**
 * The resume is whichever PDF sits in src/assets/documents. Drop one in and the
 * download button appears in the House Records; without one, visitors are
 * invited to ask for it instead.
 */
const files = import.meta.glob('../assets/documents/*.pdf', {
  eager: true,
  query: '?url',
  import: 'default',
})

export const resume = Object.values(files)[0]
