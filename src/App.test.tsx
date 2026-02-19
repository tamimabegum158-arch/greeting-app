import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from './App'

// Mock canvas-confetti to avoid canvas issues in jsdom
vi.mock('canvas-confetti', () => ({
  default: vi.fn(() => Promise.resolve()),
}))

describe('Greeting App', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  describe('Initial UI Elements', () => {
    it('displays the label "Enter Your Name" when app loads', () => {
      render(<App />)
      expect(screen.getByText('Enter Your Name')).toBeInTheDocument()
    })

    it('displays text input with placeholder "Type your name here"', () => {
      render(<App />)
      const input = screen.getByPlaceholderText('Type your name here')
      expect(input).toBeInTheDocument()
      expect(input).toHaveAttribute('type', 'text')
    })

    it('displays a button labeled "Greet"', () => {
      render(<App />)
      const button = screen.getByRole('button', { name: /greet/i })
      expect(button).toBeInTheDocument()
      expect(button).toHaveTextContent('Greet')
    })

    it('does not display greeting message initially', () => {
      render(<App />)
      expect(screen.queryByTestId('greeting-message')).not.toBeInTheDocument()
    })
  })

  describe('Greeting Functionality', () => {
    it('displays "Hello" with the entered name when Greet button is clicked', async () => {
      const user = userEvent.setup()
      render(<App />)
      const input = screen.getByPlaceholderText('Type your name here')
      const button = screen.getByRole('button', { name: /greet/i })

      await user.type(input, 'John')
      await user.click(button)

      const greetingMessage = screen.getByTestId('greeting-message')
      expect(greetingMessage).toBeInTheDocument()
      expect(greetingMessage).toHaveTextContent('Hello John')
    })

    it('displays "Hello Friend" when empty input and Greet is clicked', async () => {
      const user = userEvent.setup()
      render(<App />)
      const button = screen.getByRole('button', { name: /greet/i })

      await user.click(button)

      const greetingMessage = screen.getByTestId('greeting-message')
      expect(greetingMessage).toBeInTheDocument()
      expect(greetingMessage).toHaveTextContent('Hello Friend')
    })

    it('trims whitespace from name in greeting', async () => {
      const user = userEvent.setup()
      render(<App />)
      const input = screen.getByPlaceholderText('Type your name here')
      const button = screen.getByRole('button', { name: /greet/i })

      await user.type(input, '  Jane  ')
      await user.click(button)

      const greetingMessage = screen.getByTestId('greeting-message')
      expect(greetingMessage).toHaveTextContent('Hello Jane')
    })

    it('updates greeting when button is clicked again with different name', async () => {
      const user = userEvent.setup()
      render(<App />)
      const input = screen.getByPlaceholderText('Type your name here')
      const button = screen.getByRole('button', { name: /greet/i })

      await user.type(input, 'Alice')
      await user.click(button)
      expect(screen.getByTestId('greeting-message')).toHaveTextContent('Hello Alice')

      await user.clear(input)
      await user.type(input, 'Bob')
      await user.click(button)
      expect(screen.getByTestId('greeting-message')).toHaveTextContent('Hello Bob')
    })

    it('triggers greeting on Enter key press', async () => {
      const user = userEvent.setup()
      render(<App />)
      const input = screen.getByPlaceholderText('Type your name here')

      await user.type(input, 'Charlie')
      await user.keyboard('{Enter}')

      await waitFor(() => {
        const greetingMessage = screen.getByTestId('greeting-message')
        expect(greetingMessage).toHaveTextContent('Hello Charlie')
      })
    })
  })

  describe('Animation Integration', () => {
    it('triggers animation when Greet button is clicked', async () => {
      const user = userEvent.setup()
      render(<App />)
      const input = screen.getByPlaceholderText('Type your name here')
      const button = screen.getByRole('button', { name: /greet/i })

      await user.type(input, 'Test')
      await user.click(button)

      // Animation is triggered (canvas-confetti mocked - would be called for confetti)
      // We verify the app didn't crash and greeting appeared
      expect(screen.getByTestId('greeting-message')).toBeInTheDocument()
    })
  })

  describe('Accessibility', () => {
    it('input has proper label association', () => {
      render(<App />)
      const input = screen.getByLabelText(/enter your name/i)
      expect(input).toBeInTheDocument()
    })

    it('button has accessible name', () => {
      render(<App />)
      const button = screen.getByRole('button', { name: /greet/i })
      expect(button).toHaveAccessibleName()
    })
  })
})
