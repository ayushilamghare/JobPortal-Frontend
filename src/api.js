const API_BASE_URL = (import.meta.env.VITE_API_URL ?? '').replace(/\/+$/, '');

export async function api(path, { method = 'GET', body } = {}) {
  const token = JSON.parse(localStorage.getItem('session'))?.token;
  const isFormData = body instanceof FormData;
  const res = await fetch(`${API_BASE_URL}/api${path}`, {
    method,
    headers: { ...(!isFormData && { 'Content-Type': 'application/json' }), ...(token && { Authorization: `Bearer ${token}` }) },
    body: body && (isFormData ? body : JSON.stringify(body)),
  });
  const data = await res.json().catch(() => ({}));
  if (res.status === 401 && token) {
    localStorage.removeItem('session');
    window.location.assign('/login');
  }
  if (!res.ok) throw new Error(data.message || 'Cannot reach the server');
  return data;
}

async function fetchFile(path) {
  const token = JSON.parse(localStorage.getItem('session'))?.token;
  const res = await fetch(`${API_BASE_URL}/api${path}`, {
    headers: token ? { Authorization: `Bearer ${token}` } : {},
  });
  if (res.status === 401 && token) {
    localStorage.removeItem('session');
    window.location.assign('/login');
  }
  if (!res.ok) {
    const data = await res.json().catch(() => ({}));
    throw new Error(data.message || 'Could not load the PDF');
  }
  return res.blob();
}

export async function downloadFile(path, filename) {
  const url = URL.createObjectURL(await fetchFile(path));
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.append(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
