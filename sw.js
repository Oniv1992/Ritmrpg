/* Офлайн-кэш РИТМ. Собирается из tools/sw.template.js при каждой сборке (build.py подставляет версию и список картинок).
   Страница: сначала сеть (чтобы обновления приходили сразу), без сети — из кэша.
   Картинки: сначала кэш. В адресе картинки есть хэш (?v=…), поэтому новая версия картинки — это новый адрес. */
const VERSION = '39eab062e3';
const PAGE = 'ritm-page-' + VERSION;
const ART = 'ritm-art';
const ASSETS = ["assets/boss-chrono.webp?v=d8521bf9", "assets/boss-eclipse.webp?v=defd9927", "assets/boss-king.webp?v=7f74c0cf", "assets/boss-shade.webp?v=9e952bc0", "assets/enemy-acolyte.webp?v=ec6f77a7", "assets/enemy-archivist.webp?v=ed8fc8c8", "assets/enemy-ashpriest.webp?v=3e6dfe51", "assets/enemy-blackknight.webp?v=032d9c3d", "assets/enemy-devourer.webp?v=6a54b34f", "assets/enemy-executioner.webp?v=a264546c", "assets/enemy-golem.webp?v=acccc1fe", "assets/enemy-guardian.webp?v=e404e5ba", "assets/enemy-herald.webp?v=4c1f4283", "assets/enemy-inquisitor.webp?v=f4cfc41c", "assets/enemy-keeper.webp?v=99df36ea", "assets/enemy-marauder.webp?v=06f5bcd7", "assets/enemy-mercenary.webp?v=70d2d251", "assets/enemy-occultist.webp?v=fdae1261", "assets/enemy-overlord.webp?v=dbf09469", "assets/enemy-prophet.webp?v=206b630d", "assets/enemy-scavenger.webp?v=9a470a45", "assets/enemy-veteran.webp?v=ed30328c", "assets/hero-dwarf-0.webp?v=3c7d5d34", "assets/hero-dwarf-1.webp?v=3ffa63e0", "assets/hero-dwarf-2.webp?v=e51ec01d", "assets/hero-dwarf-3.webp?v=469a2c66", "assets/hero-dwarf-4.webp?v=f5a025fd", "assets/hero-dwarf-5.webp?v=cde730e8", "assets/hero-elf-0.webp?v=3c58d444", "assets/hero-elf-1.webp?v=29f2eb85", "assets/hero-elf-2.webp?v=04aa342b", "assets/hero-elf-3.webp?v=2138926b", "assets/hero-elf-4.webp?v=c0d6c0fe", "assets/hero-elf-5.webp?v=1e960012", "assets/hero-human-0.webp?v=ac5a268c", "assets/hero-human-1.webp?v=19af4bef", "assets/hero-human-2.webp?v=8b938b25", "assets/hero-human-3.webp?v=00f5941c", "assets/hero-human-4.webp?v=0f8d64a2", "assets/hero-human-5.webp?v=0a8db79a", "assets/hero-orc-0.webp?v=eaf5177d", "assets/hero-orc-1.webp?v=a5fc646a", "assets/hero-orc-2.webp?v=77639272", "assets/hero-orc-3.webp?v=31e66f60", "assets/hero-orc-4.webp?v=1dc37550", "assets/hero-orc-5.webp?v=f5b0baab", "assets/hero-revenant-0.webp?v=1c4dfe48", "assets/hero-revenant-1.webp?v=baf85b9b", "assets/hero-revenant-2.webp?v=007b4b47", "assets/hero-revenant-3.webp?v=63208705", "assets/hero-revenant-4.webp?v=2f6133d7", "assets/hero-revenant-5.webp?v=48d0063f", "assets/hero-tiefling-0.webp?v=92ddc099", "assets/hero-tiefling-1.webp?v=e7aeb73e", "assets/hero-tiefling-2.webp?v=af491b2a", "assets/hero-tiefling-3.webp?v=1068c126", "assets/hero-tiefling-4.webp?v=54fb6c4d", "assets/hero-tiefling-5.webp?v=0c8e960e", "assets/item-acolyte-amulet.webp?v=bbf95854", "assets/item-acolyte-bracelet.webp?v=d83e88c4", "assets/item-acolyte-gloves.webp?v=d0ece27a", "assets/item-acolyte-ring.webp?v=7d5accf5", "assets/item-acolyte-ward.webp?v=81a11fd3", "assets/item-acolyte-weapon.webp?v=2edb48c1", "assets/item-archivist-amulet.webp?v=7cd9e3be", "assets/item-archivist-bracelet.webp?v=53e0c6ca", "assets/item-archivist-gloves.webp?v=6ca1b364", "assets/item-archivist-ring.webp?v=b2242424", "assets/item-archivist-ward.webp?v=5ebd1e40", "assets/item-archivist-weapon.webp?v=305212b4", "assets/item-ashpriest-amulet.webp?v=0a371802", "assets/item-ashpriest-bracelet.webp?v=77a5fa1a", "assets/item-ashpriest-gloves.webp?v=50c52756", "assets/item-ashpriest-ring.webp?v=b4f264c4", "assets/item-ashpriest-ward.webp?v=6662bce9", "assets/item-ashpriest-weapon.webp?v=642c49f7", "assets/item-blackknight-amulet.webp?v=53aaf9f7", "assets/item-blackknight-bracelet.webp?v=f9e971d9", "assets/item-blackknight-gloves.webp?v=d0450f38", "assets/item-blackknight-ring.webp?v=f45628bf", "assets/item-blackknight-ward.webp?v=0e96bde3", "assets/item-blackknight-weapon.webp?v=b5ee9912", "assets/item-devourer-amulet.webp?v=6356f945", "assets/item-devourer-bracelet.webp?v=e33af4f6", "assets/item-devourer-gloves.webp?v=ac34d045", "assets/item-devourer-ring.webp?v=c4b8ddfe", "assets/item-devourer-ward.webp?v=c91b8e60", "assets/item-devourer-weapon.webp?v=83b2437d", "assets/item-executioner-amulet.webp?v=441fa81b", "assets/item-executioner-bracelet.webp?v=574c5e50", "assets/item-executioner-gloves.webp?v=91f93da4", "assets/item-executioner-ring.webp?v=7b658df3", "assets/item-executioner-ward.webp?v=a0c86633", "assets/item-executioner-weapon.webp?v=3d089863", "assets/item-golem-amulet.webp?v=ec9bb65c", "assets/item-golem-bracelet.webp?v=03454a55", "assets/item-golem-gloves.webp?v=6f2e4353", "assets/item-golem-ring.webp?v=93921853", "assets/item-golem-ward.webp?v=5c6513e7", "assets/item-golem-weapon.webp?v=fffcc30e", "assets/item-guardian-amulet.webp?v=43d052b3", "assets/item-guardian-bracelet.webp?v=40bf2b47", "assets/item-guardian-gloves.webp?v=7eed8687", "assets/item-guardian-ring.webp?v=068e309d", "assets/item-guardian-ward.webp?v=89d1e4a1", "assets/item-guardian-weapon.webp?v=1c226d7b", "assets/item-herald-amulet.webp?v=92357632", "assets/item-herald-bracelet.webp?v=51c8af5e", "assets/item-herald-gloves.webp?v=0cd8c886", "assets/item-herald-ring.webp?v=df10f211", "assets/item-herald-ward.webp?v=bdae9f2e", "assets/item-herald-weapon.webp?v=131fe690", "assets/item-inquisitor-amulet.webp?v=1a3d220e", "assets/item-inquisitor-bracelet.webp?v=37f3c5be", "assets/item-inquisitor-gloves.webp?v=792d0630", "assets/item-inquisitor-ring.webp?v=8bdc0139", "assets/item-inquisitor-ward.webp?v=84e3c91b", "assets/item-inquisitor-weapon.webp?v=42010466", "assets/item-keeper-amulet.webp?v=6f393059", "assets/item-keeper-bracelet.webp?v=38a332c0", "assets/item-keeper-gloves.webp?v=04d9bf6b", "assets/item-keeper-ring.webp?v=b3d31a79", "assets/item-keeper-ward.webp?v=212c1089", "assets/item-keeper-weapon.webp?v=6b44eaf4", "assets/item-marauder-amulet.webp?v=aa10ba24", "assets/item-marauder-bracelet.webp?v=c0c86381", "assets/item-marauder-gloves.webp?v=510c5cb9", "assets/item-marauder-ring.webp?v=29f84cb1", "assets/item-marauder-ward.webp?v=a4979af5", "assets/item-marauder-weapon.webp?v=e14b1fa8", "assets/item-mercenary-amulet.webp?v=c9e9a695", "assets/item-mercenary-bracelet.webp?v=6ed8cb36", "assets/item-mercenary-gloves.webp?v=7e1775dd", "assets/item-mercenary-ring.webp?v=f967e8c1", "assets/item-mercenary-ward.webp?v=2b7625ff", "assets/item-mercenary-weapon.webp?v=d314aa05", "assets/item-occultist-amulet.webp?v=a75c240f", "assets/item-occultist-bracelet.webp?v=d63a35b9", "assets/item-occultist-gloves.webp?v=1e409f85", "assets/item-occultist-ring.webp?v=6d5bf92f", "assets/item-occultist-ward.webp?v=76b860f0", "assets/item-occultist-weapon.webp?v=57c10144", "assets/item-overlord-amulet.webp?v=eac5339c", "assets/item-overlord-bracelet.webp?v=3ba4677f", "assets/item-overlord-gloves.webp?v=71fec36e", "assets/item-overlord-ring.webp?v=0e6e5b3c", "assets/item-overlord-ward.webp?v=ca174aad", "assets/item-overlord-weapon.webp?v=4feceda5", "assets/item-prophet-amulet.webp?v=ccbba9a7", "assets/item-prophet-bracelet.webp?v=46b1d8a9", "assets/item-prophet-gloves.webp?v=593b2bcc", "assets/item-prophet-ring.webp?v=c734c23d", "assets/item-prophet-ward.webp?v=9277e9cc", "assets/item-prophet-weapon.webp?v=31c3393e", "assets/item-scavenger-amulet.webp?v=d3d3889f", "assets/item-scavenger-bracelet.webp?v=7efc84ff", "assets/item-scavenger-gloves.webp?v=5087b461", "assets/item-scavenger-ring.webp?v=68006f6e", "assets/item-scavenger-ward.webp?v=81b6eb96", "assets/item-scavenger-weapon.webp?v=ddc2ab59", "assets/item-veteran-amulet.webp?v=a28970a0", "assets/item-veteran-bracelet.webp?v=eecfc9c9", "assets/item-veteran-gloves.webp?v=55cd7322", "assets/item-veteran-ring.webp?v=795ded67", "assets/item-veteran-ward.webp?v=a1370e43", "assets/item-veteran-weapon.webp?v=62eec62e", "assets/pet-ferret.webp?v=0805c3e2", "assets/pet-griffon.webp?v=626d21de", "assets/pet-moth.webp?v=ee10137f", "assets/pet-rat.webp?v=4f251a54", "assets/pet-raven.webp?v=c98caa48", "assets/pet-wolf.webp?v=975cc49f"];

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const page = await caches.open(PAGE);
    await page.addAll(['./', './index.html']).catch(() => {});
    // картинки докачиваются заранее, чтобы игра целиком работала без сети; ошибки отдельных файлов не мешают установке
    const art = await caches.open(ART);
    const have = new Set((await art.keys()).map((r) => new URL(r.url).pathname + new URL(r.url).search));
    await Promise.allSettled(ASSETS.filter((a) => !have.has(new URL(a, self.registration.scope).pathname + new URL(a, self.registration.scope).search)).map((a) => art.add(a)));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) if (key.startsWith('ritm-page-') && key !== PAGE) await caches.delete(key);
    // убрать картинки, которых нет в нынешней сборке (старые версии)
    const keep = new Set(ASSETS.map((a) => new URL(a, self.registration.scope).href));
    const art = await caches.open(ART);
    for (const req of await art.keys()) if (!keep.has(req.url)) await art.delete(req);
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return; // telegram-web-app.js и прочее чужое — как обычно
  if (url.pathname.includes('/assets/')) {
    event.respondWith(caches.open(ART).then(async (art) => {
      const hit = await art.match(req);
      if (hit) return hit;
      const res = await fetch(req);
      if (res.ok) art.put(req, res.clone());
      return res;
    }));
    return;
  }
  if (req.mode === 'navigate' || url.pathname.endsWith('/') || url.pathname.endsWith('.html')) {
    event.respondWith((async () => {
      try {
        const res = await fetch(req);
        if (res.ok) (await caches.open(PAGE)).put(req, res.clone());
        return res;
      } catch (e) {
        const page = await caches.open(PAGE);
        return (await page.match(req, { ignoreSearch: true })) || (await page.match('./index.html')) || Response.error();
      }
    })());
  }
});
