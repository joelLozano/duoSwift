export function isAnswered(q, value) {
  if (q.t === 'order') return Array.isArray(value) && value.length === q.lines.length
  if (q.t === 'text') return typeof value === 'string' && value.trim().length > 0
  return value !== undefined && value !== null
}

function normalizeText(value) {
  return value.trim().replace(/\s+/g, ' ').replace(/[.!?]+$/, '').toLocaleLowerCase('en')
}

export function isCorrect(q, value) {
  switch (q.t) {
    case 'mc':
    case 'tf':
    case 'fill':
      return value === q.a
    case 'order':
      return Array.isArray(value) && value.map((i) => q.lines[i]).join('\n') === q.lines.join('\n')
    case 'text':
      return typeof value === 'string' && [q.a, ...(q.answers || [])].some((answer) => normalizeText(answer) === normalizeText(value))
    default:
      return false
  }
}

export function correctAnswerText(q) {
  switch (q.t) {
    case 'mc':
      return q.opts[q.a]
    case 'tf':
      return q.a ? 'Verdadero' : 'Falso'
    case 'fill':
    case 'text':
      return q.a
    case 'order':
      return q.lines.join('\n')
    default:
      return ''
  }
}
