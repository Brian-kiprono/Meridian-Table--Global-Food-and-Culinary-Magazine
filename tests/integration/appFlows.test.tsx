import { fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';
import App from '../../src/App';

describe('Meridian Table integration flows', () => {
  beforeEach(() => {
    window.localStorage.clear();
    window.history.pushState({}, '', '/');
  });

  it('renders the Meridian Table editorial homepage and navigates to Recipes library', () => {
    render(<App />);
    expect(screen.getAllByText('Meridian Table').length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText(/The Quiet Geography of the Hearth/i).length).toBeGreaterThanOrEqual(1);

    const recipesLink = screen.getAllByRole('link', { name: 'Recipes' })[0]!;
    fireEvent.click(recipesLink);

    expect(screen.getByRole('heading', { name: /Tested International Recipes/i })).toBeInTheDocument();
  });

  it('filters recipes dynamically by ingredient search in Recipes library', () => {
    window.history.pushState({}, '', '/recipes');
    render(<App />);

    const searchInput = screen.getByLabelText(/Search dish, cuisine, or ingredient/i);
    fireEvent.change(searchInput, { target: { value: 'kombu' } });

    expect(screen.getByText(/Kyoto Donabe Matsutake & Rausu Kombu Dashi/i)).toBeInTheDocument();
    expect(screen.queryByText(/Smoky Fire-Reduced West African Jollof/i)).not.toBeInTheDocument();
  });

  it('scales recipe servings accurately on a recipe detail page', () => {
    window.history.pushState({}, '', '/recipes/chanterelle-egg-tagliatelle');
    render(<App />);

    expect(
      screen.getByRole('heading', { name: /Handmade Chanterelle & Thyme Egg Tagliatelle/i }),
    ).toBeInTheDocument();
    expect(screen.getByText(/300 g/i)).toBeInTheDocument();

    const increaseBtn = screen.getByRole('button', { name: 'Increase servings' });
    fireEvent.click(increaseBtn);
    expect(screen.getByText(/375 g/i)).toBeInTheDocument();
  });

  it('blocks Editorial Desk access for unauthenticated public visitors', () => {
    window.history.pushState({}, '', '/editorial-desk');
    render(<App />);

    expect(screen.getByRole('heading', { name: /Editorial Desk Access Restricted/i })).toBeInTheDocument();
  });
});
