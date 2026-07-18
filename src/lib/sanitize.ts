import DOMPurify from 'isomorphic-dompurify';

/**
 * Sanitizes CMS/user-authored HTML before it is rendered via
 * `dangerouslySetInnerHTML`. Works in both server and client components.
 */
export function sanitizeHtml(dirty: string): string {
  return DOMPurify.sanitize(dirty);
}
