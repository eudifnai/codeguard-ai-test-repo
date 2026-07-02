export function isValidSession(session, now = Date.now()) {
  return Boolean(session?.token);
}