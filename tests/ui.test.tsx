// @vitest-environment jsdom
import React from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ThemeProvider } from '@mui/material';
import { sampleArtworks } from '@kzm/shared';
import { Gallery } from '../frontend/src/components/Gallery';
import { ContactForm, Newsletter } from '../frontend/src/components/Forms';
import { theme } from '../frontend/src/theme';
import { api } from '../frontend/src/api';

afterEach(cleanup);
const wrap = (element: React.ReactNode) =>
  render(<ThemeProvider theme={theme}>{element}</ThemeProvider>);

describe('portfolio interactions', () => {
  it('filters real artwork data and opens the selected work', async () => {
    const user = userEvent.setup();
    const onSelect = vi.fn();
    wrap(<Gallery artworks={sampleArtworks} onSelect={onSelect} />);
    expect(screen.getAllByRole('button', { name: /^View / })).toHaveLength(6);
    await user.click(
      within(screen.getByRole('group', { name: 'Filter artworks' })).getByRole('button', {
        name: 'People',
      }),
    );
    expect(screen.getAllByRole('button', { name: /^View / })).toHaveLength(3);
    await user.click(screen.getByRole('button', { name: 'View In charcoal' }));
    expect(onSelect).toHaveBeenCalledWith(sampleArtworks[4]);
    await user.click(screen.getByRole('button', { name: 'All', exact: true }));
    expect(screen.getAllByRole('button', { name: /^View / })).toHaveLength(6);
  });
});

describe('submission feedback', () => {
  it('requires consent and displays success only after a successful subscription', async () => {
    const user = userEvent.setup();
    const subscribe = vi
      .spyOn(api, 'subscribe')
      .mockResolvedValue({ message: 'You are subscribed.' });
    wrap(<Newsletter />);
    await user.type(screen.getByLabelText(/Email address/), 'reader@example.com');
    await user.click(screen.getByRole('button', { name: 'Subscribe' }));
    expect(subscribe).not.toHaveBeenCalled();
    expect(screen.getByText('Please check the form fields.')).toBeTruthy();
    await user.click(screen.getByRole('checkbox'));
    await user.click(screen.getByRole('button', { name: 'Subscribe' }));
    await waitFor(() => expect(screen.getByText('You are subscribed.')).toBeTruthy());
    expect(subscribe).toHaveBeenCalledWith({
      email: 'reader@example.com',
      consent: true,
      website: '',
    });
  });

  it('preserves an enquiry and its artwork reference after a server failure', async () => {
    const user = userEvent.setup();
    const contact = vi
      .spyOn(api, 'contact')
      .mockRejectedValue(new Error('The workshop is temporarily unavailable.'));
    wrap(<ContactForm artworkId={sampleArtworks[0]!.id} />);
    await user.type(screen.getByLabelText(/Your name/), 'Art lover');
    await user.type(screen.getByLabelText(/Email address/), 'art@example.com');
    await user.type(screen.getByLabelText(/Your message/), 'Is this painting available?');
    await user.click(screen.getByRole('button', { name: 'Send message' }));
    await waitFor(() =>
      expect(screen.getByText('The workshop is temporarily unavailable.')).toBeTruthy(),
    );
    expect(contact).toHaveBeenCalledWith(
      expect.objectContaining({ artworkId: sampleArtworks[0]!.id }),
    );
    expect((screen.getByLabelText(/Your message/) as HTMLTextAreaElement).value).toBe(
      'Is this painting available?',
    );
  });
});
