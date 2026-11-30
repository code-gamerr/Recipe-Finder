import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import SearchBar from '../SearchBar';

describe('SearchBar', () => {
  it('renders search input and button', () => {
    render(<SearchBar onSearch={vi.fn()} />);
    
    expect(screen.getByPlaceholderText(/enter ingredient/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /find recipes/i })).toBeInTheDocument();
  });

  it('calls onSearch with input value when form is submitted', async () => {
    const user = userEvent.setup();
    const onSearch = vi.fn();
    render(<SearchBar onSearch={onSearch} />);
    
    const input = screen.getByPlaceholderText(/enter ingredient/i);
    await user.type(input, 'chicken');
    await user.click(screen.getByRole('button', { name: /find recipes/i }));
    
    expect(onSearch).toHaveBeenCalledWith('chicken');
    expect(onSearch).toHaveBeenCalledTimes(1);
  });

  it('clears input after successful search', async () => {
    const user = userEvent.setup();
    const onSearch = vi.fn();
    render(<SearchBar onSearch={onSearch} />);
    
    const input = screen.getByPlaceholderText(/enter ingredient/i);
    await user.type(input, 'tomato');
    await user.click(screen.getByRole('button', { name: /find recipes/i }));
    
    expect(input).toHaveValue('');
  });

  it('does not call onSearch when input is empty or only whitespace', async () => {
    const user = userEvent.setup();
    const onSearch = vi.fn();
    render(<SearchBar onSearch={onSearch} />);
    
    const button = screen.getByRole('button', { name: /find recipes/i });
    
    await user.click(button);
    expect(onSearch).not.toHaveBeenCalled();
    
    const input = screen.getByPlaceholderText(/enter ingredient/i);
    await user.type(input, '   ');
    await user.click(button);
    expect(onSearch).not.toHaveBeenCalled();
  });
});
