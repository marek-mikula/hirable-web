const INTERACTIVE_SELECTOR = 'input, a, button'

export function createInteractiveClickGuard() {
  const interactiveClicks = new WeakSet<Event>()

  return {
    capture: (event: Event): void => {
      if (event.target instanceof Element && event.target.closest(INTERACTIVE_SELECTOR)) {
        interactiveClicks.add(event)
      }
    },
    isInteractive: (event: Event): boolean => interactiveClicks.has(event),
  }
}
