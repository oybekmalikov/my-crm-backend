// ---------------------------------------------------------------------------
// Lightweight notification helper — no external library needed.
// Usage:
//   notify.success('Saved!')
//   notify.error('Something went wrong')
//   notify.info('Please wait...')
//   notify.warn('Check your input')
// ---------------------------------------------------------------------------

export type NotificationType = 'success' | 'error' | 'info' | 'warn'

interface NotifyOptions {
  duration?: number // ms, default 3500
  position?: 'top-right' | 'top-center' | 'top-left'
}

const ICONS: Record<NotificationType, string> = {
  success: '✓',
  error: '✕',
  info: 'ℹ',
  warn: '⚠',
}

// Colours are aligned with our CSS variables but written as fallback values
// so they work even if CSS vars aren't applied yet (e.g. very early toast).
const COLORS: Record<NotificationType, { bg: string; border: string; icon: string }> = {
  success: { bg: 'var(--toast-success-bg, #e6f4f0)',  border: 'var(--brand-primary, #0F6E56)',  icon: '#0F6E56' },
  error:   { bg: 'var(--toast-error-bg, #fef2f2)',    border: '#ef4444',                         icon: '#ef4444' },
  info:    { bg: 'var(--toast-info-bg, #eff6ff)',     border: '#3b82f6',                         icon: '#3b82f6' },
  warn:    { bg: 'var(--toast-warn-bg, #fffbeb)',     border: 'var(--cta-accent, #EF9F27)',       icon: '#EF9F27' },
}

/** Ensure the container exists once in the DOM */
function getContainer(position: 'top-right' | 'top-center' | 'top-left'): HTMLElement {
  const id = `notify-container-${position}`
  let el = document.getElementById(id)
  if (el) return el

  el = document.createElement('div')
  el.id = id
  el.style.cssText = `
    position: fixed;
    top: 1.25rem;
    ${position === 'top-right' ? 'right: 1.25rem;' : position === 'top-left' ? 'left: 1.25rem;' : 'left: 50%; transform: translateX(-50%);'}
    z-index: 9999;
    display: flex;
    flex-direction: column;
    gap: 0.6rem;
    pointer-events: none;
  `
  document.body.appendChild(el)
  return el
}

function show(
  type: NotificationType,
  message: string,
  { duration = 3500, position = 'top-right' }: NotifyOptions = {},
) {
  const container = getContainer(position)
  const color = COLORS[type]

  const toast = document.createElement('div')
  toast.style.cssText = `
    display: flex;
    align-items: center;
    gap: 0.75rem;
    min-width: 260px;
    max-width: 400px;
    padding: 0.85rem 1.1rem;
    background: ${color.bg};
    border-left: 4px solid ${color.border};
    border-radius: 10px;
    box-shadow: 0 8px 24px rgba(0,0,0,0.12);
    pointer-events: auto;
    cursor: pointer;
    font-family: system-ui, sans-serif;
    font-size: 0.9rem;
    color: var(--erp-neutral-text, #444441);
    opacity: 0;
    transform: translateX(20px);
    transition: opacity 0.25s ease, transform 0.25s ease;
    backdrop-filter: blur(4px);
  `

  // Icon badge
  const icon = document.createElement('span')
  icon.textContent = ICONS[type]
  icon.style.cssText = `
    display: flex;
    align-items: center;
    justify-content: center;
    width: 22px;
    height: 22px;
    min-width: 22px;
    border-radius: 50%;
    background: ${color.icon};
    color: #fff;
    font-size: 0.7rem;
    font-weight: 700;
  `

  // Message
  const text = document.createElement('span')
  text.textContent = message
  text.style.flex = '1'

  // Close button
  const close = document.createElement('button')
  close.innerHTML = '&times;'
  close.style.cssText = `
    background: none;
    border: none;
    font-size: 1.1rem;
    line-height: 1;
    color: #999;
    cursor: pointer;
    padding: 0;
    margin-left: 0.25rem;
  `
  close.onclick = () => dismiss()

  toast.appendChild(icon)
  toast.appendChild(text)
  toast.appendChild(close)
  container.appendChild(toast)

  // Animate in
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      toast.style.opacity = '1'
      toast.style.transform = 'translateX(0)'
    })
  })

  // Dismiss helper
  let dismissed = false
  const dismiss = () => {
    if (dismissed) return
    dismissed = true
    toast.style.opacity = '0'
    toast.style.transform = 'translateX(20px)'
    toast.addEventListener('transitionend', () => toast.remove(), { once: true })
  }

  const timer = setTimeout(dismiss, duration)
  toast.onclick = () => { clearTimeout(timer); dismiss() }

  return dismiss
}

export const notify = {
  success: (msg: string, opts?: NotifyOptions) => show('success', msg, opts),
  error:   (msg: string, opts?: NotifyOptions) => show('error',   msg, opts),
  info:    (msg: string, opts?: NotifyOptions) => show('info',    msg, opts),
  warn:    (msg: string, opts?: NotifyOptions) => show('warn',    msg, opts),
}
