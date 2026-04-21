# Demo 2 — Build Feature (Sıralı · Sequential)

Demo 1 paralel analiz gösterdiğine göre, bu demo sıralı build gösterecek. Farkı net olur: **bağımsız işler paralel, bağımlı işler sıralı.**

---

## Task

`/api/pricing` endpoint'i inşa et. Stripe'ta 3 tier (Starter, Pro, Enterprise), endpoint bunları JSON döndürsün.

---

## PROMPT (Claude Code'a yaz)

```
Projemde `/api/pricing` GET endpoint'i ekleyeceğiz. Static data ile
başlıyoruz — 3 tier (Starter, Pro, Enterprise). Stripe'a bağlama
yok, o sonraki iş.

4 ajanımı SIRALI çalıştır (her biri öncekinin çıktısını bekler).
Paralel değil — bağımlılık var, sırayla gidecek.

ADIM 0 — State dosyasını hazırla:
  .claude/state.md dosyasına şunu append et:
  ---
  # Build Run · /api/pricing
  Started: <timestamp>
  ---

ADIM 1 — Task(planner):
  "/api/pricing endpoint'i için plan yap.
   - Response shape: tier adı, fiyat (USD cent), features[], popular?
   - Auth gerekiyor mu? (public mi private mi?)
   - Rate limit: evet, değer?
   - Hata durumları"
  
  Sonucu .claude/state.md'ye append et:
  ## [HH:MM:SS] · PLANNER · ✓
  <plan>

ADIM 2 — Task(ui-agent):
  "Şu planı aldık: [planner'ın planı]. Gelecekte bu endpoint'i
   pricing page component'inin tüketeceği. Response'ta UI için
   hangi field'lar KRİTİK? Bir consumer brief yaz."
  
  Sonucu state.md'ye append et:
  ## [HH:MM:SS] · UI-AGENT · ✓
  <brief>

ADIM 3 — Task(builder):
  "Plan: [...] + UI brief: [...]. Şimdi implementasyon:
   1. Önce testleri yaz (vitest) — endpoint'in döndürdüğü shape'i
      ve 3 tier'ı kontrol eden testler.
   2. Sonra src/app/api/pricing/route.ts dosyasını yaz.
   3. Zod schema ile response validate et.
   4. Rate limit'i yorum satırı olarak ekle (TODO, sonraki iş).
   
   TDD disiplini uygula — test first."
  
  Sonucu state.md'ye append et:
  ## [HH:MM:SS] · BUILDER · ✓
  <summary · dosyalar, test sonuçları>

ADIM 4 — Task(reviewer):
  "Builder şu dosyaları yazdı: [...]. Hem kalite hem güvenlik
   denetimi yap. OWASP Top 10 bakış açısı, CLAUDE.md uyumu.
   CRITICAL varsa raporla."
  
  Sonucu state.md'ye append et:
  ## [HH:MM:SS] · REVIEWER · ✓ | ✗
  <findings · verdict>

ADIM 5 — Final:
  state.md'ye şunu ekle:
  # Build Complete
  Verdict: <PASS | FAIL>
  Files: <count> · Tests: <count>
  
  Ve bana konsolida özet ver:
  - Ne inşa edildi?
  - Dosya sayısı + test sayısı
  - Reviewer ne dedi?
  - Commit etmeye hazır mı?

KRİTİK: Bu SEQUENTIAL akış. 4 Task'ı aynı mesajda çağırma —
planner bitmeden ui-agent başlayamaz (plana muhtaç), ui-agent
bitmeden builder başlayamaz, vb.

Eğer reviewer CRITICAL bulursa: builder'ı tekrar çağır ("şu
issue'yu düzelt"), sonra reviewer'ı tekrar çağır ("tekrar kontrol
et"). Loop.
```

---

## Çekimde ne göreceksin

Terminal'de şöyle akış (her Task alt alta, sıralı):

```
● Task(planner)
  ⎿ Planning /api/pricing...
  ⎿ planner returned: [plan with 5 points]

Writing .claude/state.md... (planner block added)

● Task(ui-agent)
  ⎿ Reading plan...
  ⎿ Drafting consumer brief...
  ⎿ ui-agent returned: [response field requirements]

Writing .claude/state.md... (ui-agent block added)

● Task(builder)
  ⎿ Reading plan + brief...
  ⎿ Writing vitest tests...
  ⎿ Creating src/app/api/pricing/route.ts...
  ⎿ Running tests... 3/3 passing ✓
  ⎿ builder returned: [files created, tests passing]

Writing .claude/state.md... (builder block added)

● Task(reviewer)
  ⎿ Reading new files...
  ⎿ Running quality checks...
  ⎿ Running security checks...
  ⎿ reviewer returned: [findings + verdict]

Writing .claude/state.md... (reviewer block added)

# Build Complete
Files created: 2
Tests: 3/3 passing
Verdict: PASS
```

---

## Video vurgu noktaları

**1. Sequential akışı işaret et:**
> *"Gördün mü? Bu sefer Task'lar ALT ALTA — planner bitmeden ui-agent başlamıyor. Bağımlılık var. İlk demoda YAN YANAYDI, bu demoda ALT ALTA."*

**2. Real dosya üretimi:**
> *"Bakın — `src/app/api/pricing/route.ts` dosyası tamamen builder tarafından yazıldı. Test dosyası da oldu. 3 test, hepsi geçti."*

**3. Reviewer gerçek iş yaptı:**
> *"Reviewer dosyayı okudu, kontrol etti. Şu anda PASS verdi — CLAUDE.md kurallarına uydu."*

**4. State.md'yi aç, göster:**
> *"İşte build log'u. Her ajanın ne yaptığı, timestamp'iyle birlikte. Debug için altın değerinde."*

**5. Endpoint'i gerçekten test et:**
```bash
npm run dev   # ayrı terminal
curl http://localhost:3000/api/pricing
```

> *"İşte! 3 tier JSON olarak döndü. Ajanlar gerçekten çalışan bir endpoint inşa etti."*

---

## Eğer reviewer CRITICAL bulursa (bonus)

Video için bu çok dramatik bir an olur. Claude Code'a:

```
Reviewer CRITICAL buldu. Builder'ı tekrar çağır, şu issue'yu düzelt:
[reviewer'ın bulduğu şey]. Sonra reviewer'ı tekrar çalıştır, onay
versin.
```

**Terminal'de göreceksin:**

```
● Task(builder)  ← ikinci kez, fix için
  ⎿ Fixing: <issue>
  ⎿ Re-running tests... ✓

● Task(reviewer)  ← ikinci kez, onay için
  ⎿ reviewer returned: CLEAN · verdict PASS
```

**Anlat:**
> *"Gördün mü? Reviewer CRITICAL buldu → builder düzeltti → reviewer tekrar onayladı. Bu self-healing loop Ana Claude'un orkestrasyonu."*

---

## Pro tip

state.md'yi VS Code'da **sol tarafta** açık tut. Terminal ekranı sağda.

Böylece izleyici:
- **Sağda** ajanların canlı çalışmasını görür (Task blokları)
- **Solda** state.md'nin büyüdüğünü görür (her Task bitince yeni block)

Dual-view çok güçlü bir görsel.
