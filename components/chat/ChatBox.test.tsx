import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { ChatBox } from './ChatBox';
import { useChat, type UseChatReturn } from './useChat';

// Mock the useChat hook at the module level
vi.mock('./useChat');

describe('ChatBox Component', () => {
  let mockReturnValue: UseChatReturn;

  beforeEach(() => {
    mockReturnValue = {
      messages: [],
      input: '',
      status: 'idle',
      setInput: vi.fn(),
      sendMessage: vi.fn(async () => undefined),
      clearMessages: vi.fn(),
      stopMessage: vi.fn(),
      retryMessage: vi.fn(async () => undefined),
    };

    vi.mocked(useChat).mockReturnValue(mockReturnValue);
  });

  it('should render toggle button', () => {
    render(<ChatBox />);

    const toggleButton = screen.getByRole('button', { name: /open chat/i });
    expect(toggleButton).toBeInTheDocument();
    expect(toggleButton).toHaveAttribute('aria-expanded', 'false');
  });

  it('should not show chat initially', () => {
    render(<ChatBox />);

    expect(screen.queryByText('Ask Me Anything')).not.toBeInTheDocument();
  });

  it('should show chat when toggle is clicked', () => {
    render(<ChatBox />);

    const toggleButton = screen.getByRole('button', { name: /open chat/i });
    fireEvent.click(toggleButton);

    expect(screen.getByRole('dialog', { name: /ask me anything/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /close chat/i })).toBeInTheDocument();
    expect(toggleButton).toHaveAttribute('aria-expanded', 'true');
  });

  it('should hide chat when toggle is clicked again', () => {
    render(<ChatBox />);

    const toggleButton = screen.getByRole('button', { name: /open chat/i });
    fireEvent.click(toggleButton); // Open
    fireEvent.click(toggleButton); // Close

    expect(screen.queryByText('Ask Me Anything')).not.toBeInTheDocument();
    expect(toggleButton).toHaveAttribute('aria-expanded', 'false');
  });

  it('should show suggestions when no messages exist', () => {
    render(<ChatBox />);

    const toggleButton = screen.getByRole('button', { name: /open chat/i });
    fireEvent.click(toggleButton);

    expect(screen.getByText('Quick questions')).toBeInTheDocument();
    expect(screen.getByText('Discuss services')).toBeInTheDocument();
  });

  it('should not show suggestions when messages exist', () => {
    mockReturnValue.messages = [
      { id: '1', from: 'user', text: 'Hello', timestamp: new Date() },
    ];

    render(<ChatBox />);

    const toggleButton = screen.getByRole('button', { name: /open chat/i });
    fireEvent.click(toggleButton);

    expect(screen.queryByText('Try asking:')).not.toBeInTheDocument();
  });

  it('should send the suggestion text when a suggestion is clicked', () => {
    render(<ChatBox />);

    const toggleButton = screen.getByRole('button', { name: /open chat/i });
    fireEvent.click(toggleButton);

    const suggestion = screen.getByText('Discuss services');
    fireEvent.click(suggestion);

    expect(mockReturnValue.sendMessage).toHaveBeenCalledWith('Discuss services');
  });

  it('should render input field and send button', () => {
    render(<ChatBox />);

    const toggleButton = screen.getByRole('button', { name: /open chat/i });
    fireEvent.click(toggleButton);

    const input = screen.getByLabelText('Chat input');
    const sendButton = screen.getByRole('button', { name: /send message/i });

    expect(input).toBeInTheDocument();
    expect(sendButton).toBeInTheDocument();
  });

  it('should call setInput when typing in input field', () => {
    render(<ChatBox />);

    const toggleButton = screen.getByRole('button', { name: /open chat/i });
    fireEvent.click(toggleButton);

    const input = screen.getByLabelText('Chat input');
    fireEvent.change(input, { target: { value: 'Hello world' } });

    expect(mockReturnValue.setInput).toHaveBeenCalledWith('Hello world');
  });

  it('should call sendMessage when Enter is pressed', () => {
    render(<ChatBox />);

    const toggleButton = screen.getByRole('button', { name: /open chat/i });
    fireEvent.click(toggleButton);

    const input = screen.getByLabelText('Chat input');
    fireEvent.keyDown(input, { key: 'Enter' });

    expect(mockReturnValue.sendMessage).toHaveBeenCalled();
  });

  it('should not send when Enter confirms an IME composition', () => {
    render(<ChatBox />);

    fireEvent.click(screen.getByRole('button', { name: /open chat/i }));
    fireEvent.keyDown(screen.getByLabelText('Chat input'), { key: 'Enter', isComposing: true });

    expect(mockReturnValue.sendMessage).not.toHaveBeenCalled();
  });

  it('should call sendMessage when send button is clicked', () => {
    mockReturnValue.input = 'Hello';
    render(<ChatBox />);

    const toggleButton = screen.getByRole('button', { name: /open chat/i });
    fireEvent.click(toggleButton);

    const sendButton = screen.getByRole('button', { name: /send message/i });
    fireEvent.click(sendButton);

    expect(mockReturnValue.sendMessage).toHaveBeenCalled();
  });

  it('should disable input and send button when loading', () => {
    mockReturnValue.status = 'loading';

    render(<ChatBox />);

    const toggleButton = screen.getByRole('button', { name: /open chat/i });
    fireEvent.click(toggleButton);

    const input = screen.getByLabelText('Chat input');
    const sendButton = screen.getByRole('button', {
      name: /generating response, please wait/i,
    });

    expect(input).toBeDisabled();
    expect(sendButton).toBeDisabled();
    expect(sendButton).toHaveAttribute('aria-label', expect.stringMatching(/generating response, please wait/i));
  });

  it('should show typing indicator when loading', () => {
    mockReturnValue.status = 'loading';

    render(<ChatBox />);

    const toggleButton = screen.getByRole('button', { name: /open chat/i });
    fireEvent.click(toggleButton);

    expect(screen.getByText(/AI is thinking/)).toBeInTheDocument();
  });

  it('should hide typing indicator once streamed text arrives', () => {
    mockReturnValue.status = 'loading';
    mockReturnValue.messages = [
      { id: '1', from: 'user', text: 'Hello', timestamp: new Date() },
      { id: '2', from: 'bot', text: 'Fuaad builds', timestamp: new Date() },
    ];

    render(<ChatBox />);
    fireEvent.click(screen.getByRole('button', { name: /open chat/i }));

    expect(screen.getByText('Fuaad builds')).toBeInTheDocument();
    expect(screen.queryByText(/AI is thinking/)).not.toBeInTheDocument();
  });

  it('should render messages when they exist', () => {
    mockReturnValue.messages = [
      { id: '1', from: 'user', text: 'Hello', timestamp: new Date() },
      { id: '2', from: 'bot', text: 'Hi there!', timestamp: new Date() },
    ];

    render(<ChatBox />);

    const toggleButton = screen.getByRole('button', { name: /open chat/i });
    fireEvent.click(toggleButton);

    expect(screen.getByText('Hello')).toBeInTheDocument();
    expect(screen.getByText('Hi there!')).toBeInTheDocument();
  });

  it('should have proper ARIA labels and accessibility', () => {
    render(<ChatBox />);

    const toggleButton = screen.getByRole('button', { name: /open chat/i });
    fireEvent.click(toggleButton);

    expect(screen.getByLabelText('Chat input')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /send message/i })).toBeInTheDocument();
  });

  it('keeps keyboard focus inside the chat dialog', () => {
    Element.prototype.scrollIntoView = vi.fn();
    render(<ChatBox initialOpen />);
    const input = screen.getByLabelText('Chat input');
    input.focus();
    fireEvent.keyDown(input, { key: 'Tab' });
    expect(screen.getByRole('button', { name: 'Close chat' })).toHaveFocus();
  });

  it('sets the page background inert while the dialog is open', () => {
    Element.prototype.scrollIntoView = vi.fn();
    render(
      <>
        <main id="main-content">Behind the chat</main>
        <ChatBox />
      </>,
    );

    fireEvent.click(screen.getByRole('button', { name: /open chat/i }));
    expect(document.getElementById('main-content')).toHaveProperty('inert', true);

    fireEvent.click(screen.getByRole('button', { name: /close chat/i }));
    expect(document.getElementById('main-content')).toHaveProperty('inert', false);
  });

});
