export function canAccessAdmin(user) {
  return user && user.role === "admin";
}