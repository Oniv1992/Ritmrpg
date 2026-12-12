/* Офлайн-кэш РИТМ. Собирается из tools/sw.template.js при каждой сборке (build.py подставляет версию и список картинок).
   Страница: сначала сеть (чтобы обновления приходили сразу), без сети — из кэша.
   Картинки: сначала кэш. В адресе картинки есть хэш (?v=…), поэтому новая версия картинки — это новый адрес. */
const VERSION = '8b4b0d6cdc';
const PAGE = 'ritm-page-' + VERSION;
const ART = 'ritm-art';
const ASSETS = ["assets/bg-dwarf-0.webp?v=f0d19b60", "assets/bg-dwarf-1.webp?v=4c912a28", "assets/bg-dwarf-2.webp?v=2b764b4f", "assets/bg-elf-0.webp?v=69a04c93", "assets/bg-elf-1.webp?v=3fa9ddee", "assets/bg-elf-2.webp?v=d4c6fb74", "assets/bg-human-0.webp?v=180655c8", "assets/bg-human-1.webp?v=6a053933", "assets/bg-human-2.webp?v=cd88910d", "assets/bg-orc-0.webp?v=44d4605b", "assets/bg-orc-1.webp?v=a35a7d5a", "assets/bg-orc-2.webp?v=62419265", "assets/bg-revenant-0.webp?v=54cd3d32", "assets/bg-revenant-1.webp?v=841cfbd1", "assets/bg-revenant-2.webp?v=b9a6271e", "assets/bg-tiefling-0.webp?v=dc8ea5f7", "assets/bg-tiefling-1.webp?v=b31fe05f", "assets/bg-tiefling-2.webp?v=16b9cb87", "assets/boss-chrono.webp?v=d8521bf9", "assets/boss-eclipse.webp?v=defd9927", "assets/boss-king.webp?v=7f74c0cf", "assets/boss-shade.webp?v=9e952bc0", "assets/enemy-acolyte.webp?v=ec6f77a7", "assets/enemy-archivist.webp?v=ed8fc8c8", "assets/enemy-ashpriest.webp?v=3e6dfe51", "assets/enemy-blackknight.webp?v=032d9c3d", "assets/enemy-devourer.webp?v=6a54b34f", "assets/enemy-executioner.webp?v=206b630d", "assets/enemy-golem.webp?v=acccc1fe", "assets/enemy-guardian.webp?v=e404e5ba", "assets/enemy-herald.webp?v=4c1f4283", "assets/enemy-inquisitor.webp?v=f4cfc41c", "assets/enemy-keeper.webp?v=99df36ea", "assets/enemy-marauder.webp?v=06f5bcd7", "assets/enemy-mercenary.webp?v=70d2d251", "assets/enemy-occultist.webp?v=fdae1261", "assets/enemy-overlord.webp?v=dbf09469", "assets/enemy-prophet.webp?v=a264546c", "assets/enemy-scavenger.webp?v=9a470a45", "assets/enemy-veteran.webp?v=ed30328c", "assets/hero-dwarf-0.webp?v=0cb993ec", "assets/hero-dwarf-1.webp?v=dd3188f2", "assets/hero-dwarf-2.webp?v=fc71e89a", "assets/hero-dwarf-3.webp?v=bb604da5", "assets/hero-dwarf-4.webp?v=83819e26", "assets/hero-dwarf-5.webp?v=26f782fb", "assets/hero-elf-0.webp?v=d82bf899", "assets/hero-elf-1.webp?v=339c9c28", "assets/hero-elf-2.webp?v=441673a4", "assets/hero-elf-3.webp?v=91fc8413", "assets/hero-elf-4.webp?v=8d8342d3", "assets/hero-elf-5.webp?v=f5d4be80", "assets/hero-human-0.webp?v=121c8b4a", "assets/hero-human-1.webp?v=87ea34a2", "assets/hero-human-2.webp?v=4d4775fa", "assets/hero-human-3.webp?v=468cb512", "assets/hero-human-4.webp?v=32a01aa2", "assets/hero-human-5.webp?v=1cd0d185", "assets/hero-orc-0.webp?v=1a668801", "assets/hero-orc-1.webp?v=780538c7", "assets/hero-orc-2.webp?v=6883c311", "assets/hero-orc-3.webp?v=88b5630f", "assets/hero-orc-4.webp?v=80b2690d", "assets/hero-orc-5.webp?v=cd4a6f17", "assets/hero-revenant-0.webp?v=a4a907b7", "assets/hero-revenant-1.webp?v=92517abc", "assets/hero-revenant-2.webp?v=04b5ea5e", "assets/hero-revenant-3.webp?v=1b499ea7", "assets/hero-revenant-4.webp?v=d9da2de8", "assets/hero-revenant-5.webp?v=c70e7877", "assets/hero-tiefling-0.webp?v=c9bc4421", "assets/hero-tiefling-1.webp?v=49da0c13", "assets/hero-tiefling-2.webp?v=f6fd4ed0", "assets/hero-tiefling-3.webp?v=9df96765", "assets/hero-tiefling-4.webp?v=22dc128b", "assets/hero-tiefling-5.webp?v=05a7d0b0", "assets/item-acolyte-amulet.webp?v=bbf95854", "assets/item-acolyte-bracelet.webp?v=d83e88c4", "assets/item-acolyte-gloves.webp?v=d0ece27a", "assets/item-acolyte-ring.webp?v=7d5accf5", "assets/item-acolyte-ward.webp?v=81a11fd3", "assets/item-acolyte-weapon.webp?v=2edb48c1", "assets/item-archivist-amulet.webp?v=7cd9e3be", "assets/item-archivist-bracelet.webp?v=53e0c6ca", "assets/item-archivist-gloves.webp?v=6ca1b364", "assets/item-archivist-ring.webp?v=b2242424", "assets/item-archivist-ward.webp?v=5ebd1e40", "assets/item-archivist-weapon.webp?v=305212b4", "assets/item-ashpriest-amulet.webp?v=0a371802", "assets/item-ashpriest-bracelet.webp?v=77a5fa1a", "assets/item-ashpriest-gloves.webp?v=50c52756", "assets/item-ashpriest-ring.webp?v=b4f264c4", "assets/item-ashpriest-ward.webp?v=6662bce9", "assets/item-ashpriest-weapon.webp?v=642c49f7", "assets/item-blackknight-amulet.webp?v=53aaf9f7", "assets/item-blackknight-bracelet.webp?v=f9e971d9", "assets/item-blackknight-gloves.webp?v=d0450f38", "assets/item-blackknight-ring.webp?v=f45628bf", "assets/item-blackknight-ward.webp?v=0e96bde3", "assets/item-blackknight-weapon.webp?v=b5ee9912", "assets/item-devourer-amulet.webp?v=6356f945", "assets/item-devourer-bracelet.webp?v=e33af4f6", "assets/item-devourer-gloves.webp?v=ac34d045", "assets/item-devourer-ring.webp?v=c4b8ddfe", "assets/item-devourer-ward.webp?v=c91b8e60", "assets/item-devourer-weapon.webp?v=83b2437d", "assets/item-executioner-amulet.webp?v=441fa81b", "assets/item-executioner-bracelet.webp?v=574c5e50", "assets/item-executioner-gloves.webp?v=91f93da4", "assets/item-executioner-ring.webp?v=7b658df3", "assets/item-executioner-ward.webp?v=a0c86633", "assets/item-executioner-weapon.webp?v=3d089863", "assets/item-golem-amulet.webp?v=ec9bb65c", "assets/item-golem-bracelet.webp?v=03454a55", "assets/item-golem-gloves.webp?v=6f2e4353", "assets/item-golem-ring.webp?v=93921853", "assets/item-golem-ward.webp?v=5c6513e7", "assets/item-golem-weapon.webp?v=fffcc30e", "assets/item-guardian-amulet.webp?v=43d052b3", "assets/item-guardian-bracelet.webp?v=40bf2b47", "assets/item-guardian-gloves.webp?v=7eed8687", "assets/item-guardian-ring.webp?v=068e309d", "assets/item-guardian-ward.webp?v=89d1e4a1", "assets/item-guardian-weapon.webp?v=1c226d7b", "assets/item-herald-amulet.webp?v=92357632", "assets/item-herald-bracelet.webp?v=51c8af5e", "assets/item-herald-gloves.webp?v=0cd8c886", "assets/item-herald-ring.webp?v=df10f211", "assets/item-herald-ward.webp?v=bdae9f2e", "assets/item-herald-weapon.webp?v=131fe690", "assets/item-inquisitor-amulet.webp?v=1a3d220e", "assets/item-inquisitor-bracelet.webp?v=37f3c5be", "assets/item-inquisitor-gloves.webp?v=792d0630", "assets/item-inquisitor-ring.webp?v=8bdc0139", "assets/item-inquisitor-ward.webp?v=84e3c91b", "assets/item-inquisitor-weapon.webp?v=42010466", "assets/item-keeper-amulet.webp?v=6f393059", "assets/item-keeper-bracelet.webp?v=38a332c0", "assets/item-keeper-gloves.webp?v=04d9bf6b", "assets/item-keeper-ring.webp?v=b3d31a79", "assets/item-keeper-ward.webp?v=212c1089", "assets/item-keeper-weapon.webp?v=6b44eaf4", "assets/item-marauder-amulet.webp?v=aa10ba24", "assets/item-marauder-bracelet.webp?v=c0c86381", "assets/item-marauder-gloves.webp?v=510c5cb9", "assets/item-marauder-ring.webp?v=29f84cb1", "assets/item-marauder-ward.webp?v=a4979af5", "assets/item-marauder-weapon.webp?v=e14b1fa8", "assets/item-mercenary-amulet.webp?v=c9e9a695", "assets/item-mercenary-bracelet.webp?v=6ed8cb36", "assets/item-mercenary-gloves.webp?v=7e1775dd", "assets/item-mercenary-ring.webp?v=f967e8c1", "assets/item-mercenary-ward.webp?v=2b7625ff", "assets/item-mercenary-weapon.webp?v=d314aa05", "assets/item-occultist-amulet.webp?v=a75c240f", "assets/item-occultist-bracelet.webp?v=d63a35b9", "assets/item-occultist-gloves.webp?v=1e409f85", "assets/item-occultist-ring.webp?v=6d5bf92f", "assets/item-occultist-ward.webp?v=76b860f0", "assets/item-occultist-weapon.webp?v=57c10144", "assets/item-overlord-amulet.webp?v=eac5339c", "assets/item-overlord-bracelet.webp?v=3ba4677f", "assets/item-overlord-gloves.webp?v=71fec36e", "assets/item-overlord-ring.webp?v=0e6e5b3c", "assets/item-overlord-ward.webp?v=ca174aad", "assets/item-overlord-weapon.webp?v=4feceda5", "assets/item-prophet-amulet.webp?v=ccbba9a7", "assets/item-prophet-bracelet.webp?v=46b1d8a9", "assets/item-prophet-gloves.webp?v=593b2bcc", "assets/item-prophet-ring.webp?v=c734c23d", "assets/item-prophet-ward.webp?v=9277e9cc", "assets/item-prophet-weapon.webp?v=31c3393e", "assets/item-scavenger-amulet.webp?v=d3d3889f", "assets/item-scavenger-bracelet.webp?v=7efc84ff", "assets/item-scavenger-gloves.webp?v=5087b461", "assets/item-scavenger-ring.webp?v=68006f6e", "assets/item-scavenger-ward.webp?v=81b6eb96", "assets/item-scavenger-weapon.webp?v=ddc2ab59", "assets/item-veteran-amulet.webp?v=a28970a0", "assets/item-veteran-bracelet.webp?v=eecfc9c9", "assets/item-veteran-gloves.webp?v=55cd7322", "assets/item-veteran-ring.webp?v=795ded67", "assets/item-veteran-ward.webp?v=a1370e43", "assets/item-veteran-weapon.webp?v=62eec62e", "assets/pet-beetle.webp?v=a97ed828", "assets/pet-ferret.webp?v=a5e37097", "assets/pet-griffon.webp?v=56c32ce5", "assets/pet-lynx.webp?v=46d5c72c", "assets/pet-moth.webp?v=6682827a", "assets/pet-owl.webp?v=07c00906", "assets/pet-phoenix.webp?v=04616996", "assets/pet-rat.webp?v=5aa5b039", "assets/pet-raven.webp?v=792a8810", "assets/pet-twincat.webp?v=a72e011e", "assets/pet-whale.webp?v=756f96e6", "assets/pet-wolf.webp?v=b2ab6503", "assets/tex-card.webp?v=4b55bf86", "assets/tex-metal.webp?v=08db78bd", "assets/tex-page.webp?v=3f8da9b7", "assets/tex-parch.webp?v=599d47bc"];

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
