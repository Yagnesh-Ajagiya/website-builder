/**
 * Generates shareable/exportable HTML from builder blocks
 */
export const useExporter = () => {
  const exportAsHTML = (blocks: Record<string, unknown>[]): string => {
    const body = blocks.map(renderBlock).join('\n')
    return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Exported Website</title>
  <script src="https://cdn.tailwindcss.com"><\/script>
</head>
<body class="font-sans antialiased">
${body}
</body>
</html>`
  }

  const renderBlock = (block: Record<string, unknown>): string => {
    const props = block.props as Record<string, unknown>
    switch (block.type) {
      case 'heading':
        return `<${props.level} class="font-bold text-2xl">${props.text}</${props.level}>`
      case 'text':
        return `<p class="text-base leading-relaxed">${props.content}</p>`
      case 'image':
        return `<img src="${props.src}" alt="${props.alt}" style="width:${props.width};height:${props.height}" />`
      case 'button':
        return `<a href="${props.href}" class="inline-block px-6 py-3 bg-blue-600 text-white rounded-lg">${props.label}</a>`
      case 'divider':
        return `<hr style="border-top:${props.thickness}px solid ${props.color};margin:${props.margin}" />`
      default:
        return `<div data-block="${block.type}"></div>`
    }
  }

  const copyToClipboard = async (html: string): Promise<void> => {
    await navigator.clipboard.writeText(html)
  }

  return { exportAsHTML, copyToClipboard }
}
