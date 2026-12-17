import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import App from './App'
import { AppProvider } from './context/AppContext'

function renderAt(path: string) {
  return render(
    <MemoryRouter basename="/true-cost-of-living" initialEntries={[path]}>
      <AppProvider>
        <App />
      </AppProvider>
    </MemoryRouter>,
  )
}

describe('app routes', () => {
  it('renders lifestyle brand and navigation', () => {
    renderAt('/true-cost-of-living/')
    expect(
      screen.getAllByText(/True Cost of Living/i).length,
    ).toBeGreaterThan(0)
    expect(screen.getByRole('navigation', { name: 'Primary' })).toBeInTheDocument()
    expect(screen.getByText('Created by')).toBeInTheDocument()
    expect(screen.getByText('Denis Lop')).toBeInTheDocument()
  })

  it('renders compare cities page', () => {
    renderAt('/true-cost-of-living/compare')
    expect(
      screen.getByRole('heading', { name: 'Compare Cities' }),
    ).toBeInTheDocument()
  })

  it('renders shareable result card page', () => {
    renderAt('/true-cost-of-living/share')
    expect(
      screen.getByRole('heading', { name: 'Shareable result card' }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('article', { name: 'Shareable result card' }),
    ).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Save PNG' })).toBeInTheDocument()
    expect(
      screen.getByRole('button', { name: 'Share result' }),
    ).toBeInTheDocument()
    expect(screen.getByText(/Expenses only/i)).toBeInTheDocument()
  })
})
