# Video Çekimi — Terminal Demo Senaryosu

Bu dosya, Claude Code'da ajanların canlı çalışmasını izleyiciye göstermen için.

## Hazırlık (çekim öncesi 1 kere)

```bash
# 1. Bu klasöre gir
cd /Users/selma/my-project-demo

# 2. Terminal font'unu büyüt (ekranda okunabilir olsun)
#    iTerm2 → Cmd + Shift + "=" birkaç kez bas
#    Ya da: terminal → Preferences → Font size ~18pt

# 3. Terminal pencere boyutunu ayarla
#    ~100 kolon x 30 satır video için ideal

# 4. Ekran kaydı başlat (Cmd + Shift + 5 → "Record Selected Portion")
```

---

## Demo 1 — "Agents nereye kurulu?"

**[Terminal'e yaz]:**
```bash
# Proje yapısını göster
ls -la

# .claude klasörü görünür mü?
ls -la .claude/

# Ajanları listele
ls .claude/agents/

# Skill'leri listele
ls .claude/skills/
```

**[Anlat]:** *"Ajanlarım burada — planner, ui-agent, builder, reviewer. Skill'ler de orada — her ajan için ne kullanacağını biliyor."*

---

## Demo 2 — Claude Code başlat ve ajanları göster

**[Terminal'e yaz]:**
```bash
claude
```

Claude Code açılınca:

**[Claude'a yaz]:**
```
/agents
```

**[Ekranda göreceksin]:** 4 ajan listeli.

**[Anlat]:** *"Burada dört ajanımı görüyorsun — Claude Code otomatik keşfetti."*

---

## Demo 3 — Ajanları birlikte çalıştır (asıl sihir)

**[Claude'a doğal dille yaz]:**
```
Pricing sayfası yapmak istiyorum. Stripe ile 3 plan olacak. Önce planını yap.
```

**[Ne göreceksin terminal'de]:**

Claude Code otomatik olarak **planner** ajanını çağıracak. Ekranda şöyle bir şey çıkacak:

```
● I'll use the planner agent to create the implementation plan.

● Task(planner)
  ⎿ Planner: Reading context...
  ⎿ Planner: Drafting plan...
  ⎿ Planner returned: [6-step plan with risks]

Here's the plan:
1. ...
2. ...
```

**[Anlat izleyiciye]:**
- *"Bak — `Task(planner)` satırı. Ana Claude, planner'ı Task tool ile çağırıyor."*
- *"Planner kendi context'inde çalıştı, bana özet döndü. Detay siliniyor."*
- *"Şimdi planı UI agent'a geçireceğim."*

---

## Demo 4 — İkinci ajanı zinciri gör

**[Claude'a yaz]:**
```
Planı aldık, şimdi UI agent bu planı alsın ve component kararlarını versin.
```

**[Göreceksin]:**
```
● Task(ui-agent)
  ⎿ UI agent: Reading plan, existing components...
  ⎿ UI agent: Designing component hierarchy...
  ⎿ UI agent returned: [component brief]
```

**[Anlat]:** *"UI agent planı gördü, tasarım kararlarını verdi. Planner'ın kendi context'i zaten silinmişti — UI agent plana Ana Claude üzerinden eriştim."*

---

## Demo 5 — Build + Review (döngüyü tamamla)

**[Claude'a yaz]:**
```
Şimdi builder bu planı ve UI brief'i implementele etsin.
```

Builder çalışır, kod + test yazar.

**[Sonra]:**
```
Reviewer ne yazıldığını incelesin — hem kalite hem güvenlik.
```

Reviewer çağrılır, CRITICAL bulursa Ana Claude builder'a döner.

---

## Video için KRİTİK vurgu noktaları

**1. "Task(ajan-adı)" satırını işaret et:**
> *"Burası önemli. Claude Code bana 'Hangi ajanı kullandığını' gösteriyor — transparan."*

**2. Boş satırları göster:**
> *"Gördün mü, planner'ın yaptığı 20 tool call BURADA YOK. Sadece özet var. Context temiz kaldı."*

**3. Zincirin akışını vurgula:**
> *"planner → ui-agent → builder → reviewer. Hiçbiri birbirini doğrudan çağırmıyor. Ana Claude postacı."*

---

## Sık karşılaşılan sorunlar

**"`/agents` ajanları göstermiyor"**
→ `.claude/agents/` klasöründe misin? `pwd` ile kontrol et.

**"Claude ajanları otomatik çağırmıyor"**
→ Ajanın `description` alanında "Use PROACTIVELY when..." var mı? Yoksa açıkça söyle: "Use the planner agent to..."

**"Task tool çağrısı görünmüyor"**
→ Claude Code versiyonunu güncelle: `npm install -g @anthropic-ai/claude-code@latest`

---

## Çekim sonrası kontrol

- [ ] Terminal font'u okunaklı (en az 16pt)
- [ ] Ekran kaydında tüm Task(...) satırları görünüyor
- [ ] Ajan isimleri net okunuyor (planner, ui-agent, builder, reviewer)
- [ ] Zincir akışı net (planner → ui-agent → builder → reviewer)
