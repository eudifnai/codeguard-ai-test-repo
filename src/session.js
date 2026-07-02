export function isValidSession(session, now = Date.now()) {
  if (!session) {
    return false;
  }

  if (typeof session.token !== "string") {
    return false;
  }

  if (session.token.length < 16) {
    return false;
  }

  if (typeof session.expiresAt !== "number") {
    return false;
  }

  return session.expiresAt > now;
}