import { describe, expect, it } from 'vitest'
import { createInteractiveClickGuard } from '~/functions/dataGrid'

function createRow(): { row: HTMLElement, cell: HTMLElement, button: HTMLButtonElement, icon: HTMLElement } {
  const row = document.createElement('tr')
  const cell = document.createElement('td')
  const button = document.createElement('button')
  const icon = document.createElement('span')

  button.appendChild(icon)
  cell.appendChild(button)
  row.appendChild(cell)
  document.body.appendChild(row)

  return { row, cell, button, icon }
}

function clickAndCheck(row: HTMLElement, target: HTMLElement): boolean {
  const guard = createInteractiveClickGuard()
  let isInteractive: boolean | null = null

  row.addEventListener('click', guard.capture, { capture: true })
  row.addEventListener('click', (event) => {
    isInteractive = guard.isInteractive(event)
  })

  target.dispatchEvent(new MouseEvent('click', { bubbles: true }))

  return isInteractive!
}

describe('createInteractiveClickGuard', () => {
  it('detects a click inside a button', () => {
    const { row, icon } = createRow()

    expect(clickAndCheck(row, icon)).toBe(true)
  })

  it('detects a click inside a button whose content was replaced by its own click handler', () => {
    const { row, button, icon } = createRow()

    button.addEventListener('click', () => {
      button.replaceChildren(document.createElement('span'))
    })

    expect(clickAndCheck(row, icon)).toBe(true)
  })

  it('ignores a click outside of interactive elements', () => {
    const { row, cell } = createRow()

    expect(clickAndCheck(row, cell)).toBe(false)
  })
})
