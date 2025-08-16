import React from 'react';
import App from '../src/App';
import { fireEvent, render, screen } from '@testing-library/react';

describe('', () => {
  it('initial state', () => {
    render(<App />);

    const countParagraph = screen.getByRole('paragraph');
    expect(countParagraph.textContent).toBe("count : 5");
  })
  it('increase state', () => {
    render(<App />);

    const increaseButton = screen.getByRole('button', {name: 'increase'});
    fireEvent.click(increaseButton);

    const countParagraph = screen.getByRole('paragraph');
    expect(countParagraph.textContent).toBe("count : 6");
  })
  it('decrease state', () => {
    render(<App />);

    const decreaseButton = screen.getByRole('button', {name: 'decrease'});
    fireEvent.click(decreaseButton);

    const countParagraph = screen.getByRole('paragraph');
    expect(countParagraph.textContent).toBe("count : 4");
  })
})