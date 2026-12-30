import { act, renderHook, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import useFetch from './useFetch.js';

describe('useFetch', () => {
  beforeEach(() => {
    vi.stubGlobal('fetch', vi.fn());
  });

  it('loads data and refetches when requested', async () => {
    fetch.mockResolvedValue({ ok: true, json: async () => [{ id: 1, name: 'Ada' }] });
    const { result } = renderHook(() => useFetch('/users'));

    expect(result.current.loading).toBe(true);
    await waitFor(() => expect(result.current.data).toEqual([{ id: 1, name: 'Ada' }]));
    expect(result.current.loading).toBe(false);

    act(() => result.current.refetch());
    await waitFor(() => expect(fetch).toHaveBeenCalledTimes(2));
  });

  it('exposes a readable HTTP error', async () => {
    fetch.mockResolvedValue({ ok: false, status: 503 });
    const { result } = renderHook(() => useFetch('/users'));

    await waitFor(() => expect(result.current.error).toBe('Request failed (503).'));
    expect(result.current.loading).toBe(false);
  });
});
