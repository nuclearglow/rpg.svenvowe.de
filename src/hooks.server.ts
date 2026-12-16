import type { HandleServerError } from '@sveltejs/kit';

/**
 * Logs unexpected errors as one line with the stack. Requests for unknown paths (scanners) get
 * status 404 and are not logged.
 */
export const handleError: HandleServerError = ({ error, event }) => {
  if ((error as { status?: number } | null)?.status === 404) {
    return { message: 'Not found' };
  }

  console.error(`${event.request.method} ${event.url.pathname}`, error);

  return { message: 'Internal Error' };
};
