import type { Block } from '~/stores/builder'

/**
 * Composable for creating new builder blocks with unique IDs
 */
export const useBlocks = () => {
  const createBlock = (type: Block['type'], overrides?: Partial<Block>): Block => {
    const defaultProps: Record<Block['type'], Record<string, unknown>> = {
      heading: { text: 'Your Heading', level: 'h2', align: 'left' },
      text: { content: 'Your text content here...', align: 'left' },
      image: { src: '', alt: '', width: '100%', height: 'auto' },
      button: { label: 'Click Me', href: '#', variant: 'primary', size: 'md' },
      video: { src: '', autoplay: false, controls: true, muted: false },
      divider: { thickness: 1, color: '#e5e7eb', margin: '16px' },
      card: { title: 'Card Title', description: 'Card description', image: '' },
      grid: { columns: 3, gap: '16px', children: [] },
    }

    return {
      id: crypto.randomUUID(),
      type,
      props: defaultProps[type],
      ...overrides,
    }
  }

  return { createBlock }
}
