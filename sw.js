/* ============================================================
   Planejamento em Mãos — service worker SEM modo offline

   O modo offline foi desligado (dez/2026): às vezes ele abria uma
   versão antiga do app. Este arquivo continua existindo só para:
   • substituir o service worker antigo nos aparelhos que já tinham o app;
   • apagar tudo o que ele tinha guardado;
   • recarregar as telas abertas, que passam a vir sempre da internet;
   • manter o app "instalável" no computador/celular.
   Não guarda nada e não intercepta nenhum acesso (não tem "fetch").
   ============================================================ */
self.addEventListener('install', () => self.skipWaiting());

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const nomes = await caches.keys();
    await Promise.all(nomes.map(n => caches.delete(n)));
    await self.clients.claim();
    // recarrega as telas abertas para trocar a versão antiga pela atual
    const telas = await self.clients.matchAll({ type: 'window' });
    telas.forEach(t => { try { t.navigate(t.url); } catch (e) {} });
  })());
});
