---
name: "LiftTrack Athletic Dark"
description: "Minimal, high-contrast charcoal and volt-lime design system for LiftTrack strength training mobile app."
---

## Overview

LiftTrack'ın tasarım sistemi, spor salonunda tek elle hızlı ve hatasız kullanım için tasarlanmış, dikkat dağıtmayan, yüksek kontrastlı ve atletik bir karanlık tema sunar. Hevy, Strong ve Linear'ın işlevsel netliğinden ilham alır; gereksiz süslemelerden, gradyanlardan, cam efektlerinden ve aşırı yuvarlatılmış kartlardan kaçınır. Her piksel; set kaydetme, önceki performansı görme ve aşamalı yüklenmeyi (progressive overload) takip etme hızına hizmet eder.

## Colors

Kömür (charcoal) tonlarındaki katmanlı koyu yüzeyler, spor salonu ortamında göz yormadan maksimum okunabilirlik sağlar. Tek bir belirgin vurgu rengi olan **Volt Lime** (`#C8F135`), yalnızca birincil eylemler, aktif set tamamlama ve kişisel rekor (PR) vurguları için kullanılır.

- **Primary (Volt Lime):** Birincil CTA butonları, aktif navigasyon öğesi ve set tamamlama onayları.
- **Surfaces:** Saf siyah (`#000000`) yerine `#111214` taban ve `#1A1C20` / `#22252A` yüzey basamakları kullanılır.
- **Semantic:** Başarı (`#22C55E`), uyarı (`#F59E0B`) ve hata (`#F87171`) renkleri yalnızca durum bildirimi içindir.

```yaml
colors:
  primary: "#C8F135"
  on-primary: "#111214"
  primary-container: "#262E0B"
  on-primary-container: "#D8F768"
  secondary: "#9CA3AF"
  on-secondary: "#111214"
  secondary-container: "#22252A"
  on-secondary-container: "#E5E7EB"
  surface: "#111214"
  surface-container-lowest: "#0C0D0F"
  surface-container-low: "#16181C"
  surface-container: "#1A1C20"
  surface-container-high: "#22252A"
  surface-container-highest: "#2B2F36"
  on-surface: "#F4F5F7"
  on-surface-variant: "#9CA3AF"
  outline: "#5B616E"
  outline-variant: "#272A30"
  success: "#22C55E"
  on-success: "#0B1F12"
  success-container: "#122B1B"
  on-success-container: "#86EFAC"
  warning: "#F59E0B"
  on-warning: "#111214"
  warning-container: "#2D210B"
  on-warning-container: "#FCD34D"
  error: "#F87171"
  on-error: "#111214"
  error-container: "#3B1518"
  on-error-container: "#FCA5A5"
```

## Typography

Başlıklar için geometrik ve güçlü **Plus Jakarta Sans**, arayüz metinleri için yüksek okunabilirlik sunan **DM Sans** ve ağırlık, tekrar, süre, yüzde gibi tüm sayısal veriler için `tabular-nums` destekli **JetBrains Mono** kullanılır.

```yaml
typography:
  display-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 36px
    fontWeight: 700
    lineHeight: 42px
    letterSpacing: -0.75px
  display-lg-mobile:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: -0.5px
  headline-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 24px
    fontWeight: 700
    lineHeight: 30px
    letterSpacing: -0.4px
  headline-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 26px
    letterSpacing: -0.25px
  title-md:
    fontFamily: "DM Sans"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 22px
    letterSpacing: -0.1px
  title-sm:
    fontFamily: "DM Sans"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0px
  body-md:
    fontFamily: "DM Sans"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  body-sm:
    fontFamily: "DM Sans"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 16px
    letterSpacing: 0.1px
  label-lg:
    fontFamily: "DM Sans"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 18px
    letterSpacing: 0.1px
  label-sm:
    fontFamily: "DM Sans"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 14px
    letterSpacing: 0.4px
  mono-lg:
    fontFamily: "JetBrains Mono"
    fontSize: 22px
    fontWeight: 700
    lineHeight: 28px
    letterSpacing: -0.5px
  mono-md:
    fontFamily: "JetBrains Mono"
    fontSize: 15px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: -0.2px
  mono-sm:
    fontFamily: "JetBrains Mono"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0px
```

## Layout & Spacing

Mobil öncelikli (390px genişlik) tek sütunlu akışkan düzen kullanılır. iOS ve Android güvenli alanları (üst durum çubuğu için `pt-11` / `44px`, alt navigasyon çubuğu için `pb-6` / `24px`) korunur. Tüm dokunma hedefleri en az `44px x 44px` boyutundadır.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 12px
  gutter-lg: 16px
  gutter-xl: 24px
  section: 24px
  page-margin: 16px
```

## Elevation & Depth

Gölgeler, neon parlamalar ve arka plan bulanıklığı (glassmorphism) kesinlikle kullanılmaz. Derinlik yalnızca yüzey tonu basamakları (`surface` -> `surface-container` -> `surface-container-high`) ve `1px` kalınlığındaki yapısal `outline-variant` (`#272A30`) çizgileri ile sağlanır.

## Shapes

Keskin ve mimari bir köşe dili benimsenir. Gereksiz aşırı yuvarlatmalardan (`rounded-2xl`, `rounded-full` kartlar) kaçınılır.

```yaml
rounded:
  sm: 2px
  DEFAULT: 4px
  md: 6px
  lg: 8px
  full: 9999px
```

## Motion & Micro-interaction

Geçişler hızlı, mekanik ve nettir. Set tamamlama onayı ve zamanlayıcı güncellemeleri anında tepki verir.

```yaml
motion:
  state-change:
    duration: 100ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 200ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 140ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Dil ve Birimler:** Tüm arayüz metinleri doğal, kısa ve net Türkçe ile yazılır. Ağırlıklar yalnızca `kg` cinsinden gösterilir.
- **Ton:** Doğrudan, teknik ve motive edici; pazarlama klişelerinden uzak ("Harika gidiyorsun!" yerine "Yeni Rekor: 100 kg × 5").
- **Eylem Etiketleri:** Fiil odaklı kısa ifadeler ("Antrenmanı Başlat", "Seti Tamamla", "Rutin Oluştur").
- **Sayısal Format:** `82.5 kg`, `+2.5 kg`, `01:30`, `%12` gibi tutarlı ve `tabular-nums` hizalı formatlar kullanılır.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Chip** → `@components/chip.html` — `chip-action`, `chip-input`, `chip-with-icon`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Tabs** → `@components/tabs.html` — `tabs-horizontal`, `tabs-with-icon`

## Do's and Don'ts

- **Yap:** Tüm sayılarda (kg, tekrar, süre, yüzde) `tabular-nums` ve `font-mono` kullan.
- **Yap:** Alt navigasyon çubuğunu tek elle başparmak erişimine uygun, net ikon + etiketli tut.
- **Yapma:** Gradyan, glow, drop-shadow veya `backdrop-blur` (glassmorphism) kullanma.
- **Yapma:** Dekoratif amaçlı kart içinde kart (nested cards) oluşturma; liste satırlarını 1px `outline-variant` çizgilerle ayır.
