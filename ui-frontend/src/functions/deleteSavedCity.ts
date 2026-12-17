//deletes a saved city from the backend by id

export async function deleteSavedCity(id: number): Promise<void> {
  const res = await fetch(`/api/cities/${encodeURIComponent(String(id))}`, {
    method: 'DELETE',
  });
  if (!res.ok) {
    const body = (await res.json().catch(() => null)) as { error?: string } | null;
    throw new Error(body?.error ?? `HTTP ${res.status}`);
  }
}
