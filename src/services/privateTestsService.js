// Private practice tests (real past exams) live on the Jarvis server, not in this public repo.
// Only Ken's Google account gets them; everyone else gets an empty list.
const JARVIS_URL = 'https://linebot-tntg.onrender.com';
const OWNER_EMAIL = 'kenworakorn@gmail.com';

export async function loadPrivateTests(firebaseUser) {
  if (!firebaseUser || firebaseUser.isAnonymous || firebaseUser.email !== OWNER_EMAIL) return [];
  try {
    const token = await firebaseUser.getIdToken();
    const res = await fetch(`${JARVIS_URL}/api/private-tests`, { headers: { Authorization: `Bearer ${token}` } });
    if (!res.ok) return [];
    const { tests } = await res.json();
    return Array.isArray(tests) ? tests : [];
  } catch (err) {
    console.error('Private tests unavailable:', err);
    return [];
  }
}

// Put each private test at the front of its class's list.
export function withPrivateTests(classes, privateTests) {
  if (!privateTests.length) return classes;
  return classes.map((c) => {
    const extra = privateTests.filter((p) => p.classId === c.id).map((p) => p.test);
    return extra.length ? { ...c, tests: [...extra, ...c.tests] } : c;
  });
}
