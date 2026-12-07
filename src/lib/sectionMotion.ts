export function attachSectionMotion(root: HTMLElement) {
  const preference = window.matchMedia('(prefers-reduced-motion: no-preference)')
  if (!preference.matches || !('IntersectionObserver' in window)) return () => {}

  const targets = [...root.querySelectorAll<HTMLElement>('[data-reveal]')]
  const pending = new Set<HTMLElement>()
  const reveal = (target: HTMLElement, immediate = false) => {
    if (!pending.delete(target)) return
    target.dataset.revealState = immediate ? 'instant' : 'visible'
    observer.unobserve(target)
    if (!pending.size) observer.disconnect()
  }
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) reveal(entry.target as HTMLElement)
    }
  }, { rootMargin: '0px 0px -24px 0px', threshold: 0 })

  for (const target of targets) {
    if (target.getBoundingClientRect().top < window.innerHeight || target.contains(document.activeElement)) continue
    observer.observe(target)
    pending.add(target)
    target.dataset.revealState = 'pending'
  }
  if (!pending.size) observer.disconnect()

  const onFocus = (event: FocusEvent) => {
    if (!(event.target instanceof Element)) return
    const target = event.target.closest<HTMLElement>('[data-reveal]')
    if (target) reveal(target, true)
  }
  const finish = () => {
    for (const target of pending) reveal(target, true)
    for (const target of targets) target.dataset.revealState = 'instant'
  }
  const onPreferenceChange = () => {
    if (!preference.matches) finish()
  }
  root.addEventListener('focusin', onFocus)
  preference.addEventListener('change', onPreferenceChange)

  return () => {
    finish()
    observer.disconnect()
    root.removeEventListener('focusin', onFocus)
    preference.removeEventListener('change', onPreferenceChange)
  }
}
