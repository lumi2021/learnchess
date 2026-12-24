/* O app se chamava de outro jeito: traz preferências e progresso salvos com o nome antigo. */
try {
  for (const key of Object.keys(localStorage)) {
    if (!key.startsWith('minixadrez.')) continue;
    const next = 'learnchess.' + key.slice('minixadrez.'.length);
    if (localStorage.getItem(next) === null) localStorage.setItem(next, localStorage.getItem(key)!);
    localStorage.removeItem(key);
  }
} catch { /* sem armazenamento */ }
export {};
