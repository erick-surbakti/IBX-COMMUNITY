let token: string | null = null;

export function setToken(nextToken: string | null) {
  token = nextToken;
}

export function getToken() {
  return token;
}

export function clearToken() {
  token = null;
}

export function isAuthed() {
  return Boolean(token);
}
