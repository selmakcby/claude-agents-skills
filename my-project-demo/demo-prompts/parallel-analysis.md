# Parallel Agent Demo — Prompt

Bu promptu Claude Code'a **aynen kopyala-yapıştır**. 4 ajan paralel çalışıp her birinin raporunu `state.md` dosyasına yazacak.

---

## PROMPT (Claude Code'a bunu yaz)

```
Bu projeyi 4 farklı uzman ajana PARALEL olarak analiz ettirmeni istiyorum.
Her ajanın çıktısını bir state dosyasına kaydedeceğim — böylece kim ne yaptı
görebileyim.

ADIM 1 — State dosyasını hazırla:
- `.claude/state.md` dosyası yoksa oluştur.
- Üstüne şunu yaz:
  # Agent Run Log
  Run başladı: <current timestamp>
  ---

ADIM 2 — 4 ajanı AYNI mesajda (paralel) çağır:

  Task(planner):
    "Bu projenin mimari tarafını analiz et. package.json, CLAUDE.md,
     src/ yapısını oku. En önemli 5 mimari bulgu çıkar."

  Task(ui-agent):
    "Bu projenin tasarım/frontend tarafını analiz et. Mevcut UI stack,
     component yapısı, design system durumu. En önemli 5 bulgu çıkar."

  Task(builder):
    "Bu projenin backend/API tarafını analiz et. Mevcut routes, DB
     bağlantıları, entegrasyonlar. En önemli 5 bulgu çıkar."

  Task(reviewer):
    "Bu projenin kalite + güvenlik durumunu analiz et. CLAUDE.md
     uyumu, OWASP Top 10 riskleri, acil düzeltmeler. En önemli
     5 bulgu çıkar."

ÖNEMLİ: 4 Task() çağrısını TEK yanıtında yap — böylece paralel
koşarlar. Alt alta sequential çağırma.

ADIM 3 — Her ajan raporunu dönderince, rapor .claude/state.md
dosyasına APPEND et. Format her ajan için:

  ## [HH:MM:SS] · PLANNER · ✓ completed
  <planner'ın dönen raporu>
  ---

ADIM 4 — 4'ü de bitince state.md'ye şunu ekle:

  # Run Complete
  Tamamlanma: <timestamp>
  Ajanlar: 4/4 ✓

ADIM 5 — Bana konsolida özet ver: 4 ajan birlikte ne buldu?
```

---

## Çekim sırasında ne göreceksin?

Terminal'de şuna benzer çıktı (4 Task paralel başlar):

```
● Task(planner)           ─┐
● Task(ui-agent)          ─┤  ← HEPSİ AYNI ANDA
● Task(builder)           ─┤
● Task(reviewer)          ─┘
  ⎿ planner working...
  ⎿ ui-agent working...
  ⎿ builder working...
  ⎿ reviewer working...
  ⎿ planner returned   ← dönüş sırası farklı olabilir
  ⎿ reviewer returned
  ⎿ builder returned
  ⎿ ui-agent returned

Writing .claude/state.md...
Run complete. 4/4 agents finished.
```

## Çekim sonrası ne göstereceksin

```bash
# state.md'yi aç ve göster
cat .claude/state.md

# Ya da VS Code'da aç
code .claude/state.md
```

İçinde her ajanın raporu sırayla olacak — izleyici "aa, hepsi paralel çalışmış, hepsinin bulgusu burada" diyecek.

---

## İzleyiciye ne anlatacaksın?

**[Prompt'u yazdıktan sonra]:**
> *"Şimdi 4 ajan aynı anda çalışacak — sırayla değil. Ana Claude hepsini birden spawn ediyor."*

**[Task(...) satırları yan yana çıkınca]:**
> *"Bakın — planner, ui-agent, builder, reviewer. Dördü de aynı saniyede başladı. Her biri farklı bir açıdan projeyi inceliyor."*

**[Dönüşler gelince, state.md'yi aç]:**
> *"İşte state dosyası. 4 ajan ne yaptı, raporları burada. Farklı zamanlarda bittiler — ama hepsi kendi bulgusunu kaydetti."*

---

## Önemli nüans (izleyiciye söylenebilir)

> *"Normalde bu ajanlar state paylaşmıyor. Ben bu demo için Ana Claude'a 'raporları topla, state.md'ye yaz' dedim. Yani state'i yazan Ana Claude — ajanların kendisi değil. Ajanlar sadece rapor döndürüyor. Bu ayrım Video 2'de Obsidian entegrasyonunda değişecek."*

---

## Promptu daha kısa istersen (minimalist versiyon)

```
4 ajanımı (planner, ui-agent, builder, reviewer) PARALEL çalıştır.
Her biri bu projeyi kendi uzmanlık alanından analiz etsin ve 5 ana
bulgu çıkarsın.

Önce .claude/state.md dosyası hazırla. 4 Task'ı TEK yanıtında çağır.
Her ajan raporunu döndürdüğünde rapora [HH:MM:SS · AGENT] header'ı
ekleyip state.md'ye append et. Sonunda bana özet ver.
```
