# Premium Website Design Concept: Shalu Herbal Beauty Services (Updated)

This document establishes the **Visual Identity, Style Guide, UI Component System, and Homepage Layout Concept** for **Shalu Herbal Beauty Services**. 

It transforms a standard local salon card into a **luxury herbal wellness spa and boutique beauty studio** experience. It is designed to feel airy, calm, feminine, and sophisticated, using elegant editorial typography, frosted glass textures, organic line art, and a warm, inviting color palette.

---

## 1. Visual Design Mood & Positioning

The website positioning shifts from a transactional "salon list" to a **holistic wellness sanctuary**.

*   **Airy & Spacious**: Generous use of white space to give elements "room to breathe," mimicking the uncluttered, peaceful environment of a premium spa.
*   **Tactile & Organic**: Incorporating soft floral line drawings, organic leaf shadows, and curved borders that echo natural forms.
*   **Glassmorphic Depth**: Subtle, semi-transparent overlays that feel like frosted glass bottles, adding dimension without cluttering the light aesthetic.
*   **Trustworthy & Professional**: Retaining the exact original logo and legal registration (UEN: 202553432E) to emphasize established credibility.

---

## 2. Color Palette & CSS Custom Properties

To prevent a standard "pink salon template" feel, the colors use a warm, rich palette centered on deep rose burgundy, cream, soft mauve, and champagne gold, balanced with sage green for botanical freshness.

| Color Token | Hex Code | Role in Interface | Color Weight (%) |
| :--- | :--- | :--- | :--- |
| **Cream** | `#FDF8F4` | Primary background, clean canvas | 60% |
| **Warm Ivory** | `#F8F3EE` | Section backgrounds, subtle contrasts | 20% |
| **Text (Deep Charcoal-Brown)**| `#4A3A3A` | Body copy, secondary headers, high readability | 10% |
| **Primary Rose Burgundy** | `#8C4A63` | Editorial headings, primary CTAs, active states | 5% |
| **Soft Mauve Rose** | `#B784A7` | Hover states, secondary accents, badges | 3% |
| **Blush Pink** | `#EBCFD3` | Soft background gradients, decorative glows | 1% |
| **Champagne Gold** | `#D4B483` | Borders, botanical icons, rating stars, accents | 1% |
| **Sage Green** | `#B7C4AE` | Herbal tags, botanical line drawings, leaf accents| 1% |

### CSS Variables Implementation (`index.css` system):
```css
:root {
  --color-bg-primary: #FDF8F4;      /* Cream */
  --color-bg-secondary: #F8F3EE;    /* Warm Ivory */
  --color-text-main: #4A3A3A;       /* Charcoal Brown */
  --color-primary: #8C4A63;         /* Rose Burgundy */
  --color-accent-mauve: #B784A7;    /* Soft Mauve */
  --color-accent-blush: #EBCFD3;    /* Blush Pink */
  --color-accent-gold: #D4B483;     /* Champagne Gold */
  --color-accent-sage: #B7C4AE;     /* Sage Green */
  
  --glass-bg: rgba(253, 248, 244, 0.65);
  --glass-border: rgba(212, 180, 131, 0.25);
  --glass-shadow: 0 8px 32px 0 rgba(140, 74, 99, 0.04);
  
  --font-heading: 'Playfair Display', 'Cormorant Garamond', serif;
  --font-body: 'Inter', 'Manrope', sans-serif;
}
```

---

## 3. Typography Hierarchy

The typography structure uses large, elegant serif headers paired with clean, highly legible geometric sans-serif body text.

*   **Font Import (Google Fonts)**:
    *   Serif: Playfair Display & Cormorant Garamond
    *   Sans-Serif: Inter & Manrope
*   **Hierarchy Scale**:
    *   **Hero Headings (H1)**: `4.5rem` / `72px` (on Desktop), Cormorant Garamond, Italic/Regular blend, tracking `-0.02em`.
    *   **Section Headings (H2)**: `2.5rem` / `40px`, Playfair Display, Regular, tracking `0.02em`, Rose Burgundy color.
    *   **Card Titles (H3)**: `1.25rem` / `20px`, Playfair Display, Semi-bold, Charcoal-Brown color.
    *   **Body Copy (p)**: `1rem` / `16px`, Inter, Light/Regular (`font-weight: 300` or `400`), Line Height `1.75`, color Text (`#4A3A3A`).
    *   **Subheadings / Overlines**: `0.85rem` / `13px`, Manrope, Bold, uppercase, letter-spacing `0.15em`, Mauve Rose (`#B784A7`) or Sage Green (`#B7C4AE`).

---

## 4. UI Component System

### A. Buttons (Interactive Call-to-Actions)
*   **Primary CTA Button (Solid Elegant)**:
    *   *Styling*: Background `--color-primary` (Burgundy), text `--color-bg-primary` (Cream), rounded corners (`border-radius: 50px`), letter-spacing `0.05em`, uppercase, light gold border (`1px solid var(--color-accent-gold)`).
    *   *Hover State*: Shift background to `--color-accent-mauve`, border to solid `--color-accent-gold`, and scale upward slightly (`transform: translateY(-2px)`). Soft glow shadow (`box-shadow: 0 6px 20px rgba(140, 74, 99, 0.15)`).
*   **Secondary Button (Outline / Floating)**:
    *   *Styling*: Background `transparent`, border `1px solid var(--color-primary)`, text `--color-primary`, rounded (`50px`).
    *   *Hover State*: Background `--color-primary`, text `--color-bg-primary`, smooth transit (`transition: all 0.4s ease`).
*   **Floating WhatsApp Button**:
    *   *Position*: Fixed bottom-right corner (`bottom: 30px; right: 30px; z-index: 9999;`).
    *   *Styling*: Circular green/gold brand badge with a soft glassmorphic backdrop glow, utilizing a gentle breathing pulse ring (`animation: pulse 2s infinite`). On hover, it slides open horizontally to reveal the text "Book Appointment".

### B. Cards (Service & Experience Showcases)
*   **Frosted Glass Card (Glassmorphism)**:
    *   *Styling*: Background `var(--glass-bg)`, backdrop-filter `blur(8px)`, border `1px solid var(--glass-border)`, border-radius `24px` (very soft, premium curves), shadow `var(--glass-shadow)`.
    *   *Hover State*: Border becomes slightly warmer gold (`rgba(212, 180, 131, 0.5)`), card lifts slightly, background gets a soft glow using a Blush Pink radial gradient offset behind the card.

---

## 5. Floral & Botanical Art Direction

Botanical assets will serve as quiet frame decorations to emphasize "herbal" wellness, rather than dominant graphics.

*   **Line Art**: Thin gold or sage green strokes of leaves, eucalyptus branches, or abstract petals.
*   **Placement Strategy**:
    *   Top-left and bottom-right corner accents on frosted glass cards.
    *   Slow-moving, transparent floating leaf silhouettes in the background of long scrollable sections.
    *   Decorative dividers between sections (e.g., a single minimal leaf line drawing instead of a straight line).

---

## 6. Homepage Layout & Section Wireframes

The homepage is organized as an elegant scrolling editorial narrative:

1.  **Header**:
    *   Sticky frosted glass bar (`backdrop-filter: blur(12px)`).
    *   Preserves the original logo on the left (rounded burgundy-gold badge).
    *   Right side has contact link and a thin-outlined gold "Reserve" button that links to WhatsApp.
2.  **Hero Section**:
    *   Background: Soft Ivory-to-Cream gradient.
    *   Left side: Headline "Natural Beauty, Timeless Confidence" in large Cormorant Garamond typography. Below it, a short description: *"Experience premium herbal treatments tailored to restore your natural glow and soothe your senses."*
    *   Right side: A large, elegant image with a smooth organic, pebble-like SVG mask (avoiding sharp square corners).
3.  **Why Choose Us Cards**:
    *   A row of 3 elegant, thin-bordered cards detailing brand strengths:
        *   **Time-Tested Herbal Formulations**: Premium natural extracts, powders, and oils carefully curated for sensitive skin.
        *   **Boutique Personalized Care**: Tailored consultations ensuring every treatment matches your unique skin and hair texture.
        *   **Trusted Salon Expertise**: Licensed salon (UEN: 202553432E) serving the Choa Chu Kang community with decades of trusted family service.
4.  **Interactive Treatment Finder**:
    *   An elegant, minimalist quiz widget.
    *   Users choose their concern (e.g., *"Rejuvenate Skin"*, *"Shape Brows"*, *"Hair Root Health"*, *"Detoxification"*).
    *   On selection, it displays a recommended service (e.g., *"Custom Herbal Rejuvenation Facial"* or *"Ayurvedic Hot Oil Massage"*) with a brief explanation, duration, and a direct click-to-book link: `"Select & Book via WhatsApp"`.
5.  **Most Loved Treatments**:
    *   Showcases the top 3 client favorites in highly detailed card designs:
        1.  **Signature Herbal Radiance Facial**: Deep skin cleansing, steam, massage, and bespoke herbal paste application (60 mins).
        2.  **Boutique Brow & Lip Artistry**: Precise organic cotton threading to naturally sculpt brows and remove facial fuzz (30 mins).
        3.  **Warm Ayurvedic Head Oil Therapy**: Premium herbal root treatment with relaxing shoulder and scalp stimulation (45 mins).
    *   Each card lists clear durations, benefits, and an immediate booking link.
6.  **Curated Services Grid (Frosted Glass Cards)**:
    *   Features the core services exactly as listed on the card, but elevated in presentation:
        *   **Facial Treatments**: Custom herbal facials, cleansing, and rejuvenation.
        *   **Threading**: Organic cotton thread brow shaping, full-face threading.
        *   **Waxing**: Smooth botanical waxing for sensitive skin.
        *   **Hot Oil Therapy**: Ayurvedic scalp and hair root nutrition.
        *   **Ear & Tummy Candling**: Gentle thermotherapy for detox and relief.
7.  **WhatsApp Booking CTA (Replaces Reservation Form)**:
    *   A beautiful, warm Ivory background banner with gold leaf accents.
    *   Headline: *"Reserve Your Luxury Spa Experience"*
    *   Paragraph: *"No complex forms. Message us on WhatsApp to select your service, preferred date, and secure your session in under a minute."*
    *   Button: Solid Rose Burgundy CTA styled as: `"Book via WhatsApp (97505371)"` (links to `https://wa.me/6597505371?text=Hi%20Shalu%20Herbal...`).
8.  **Footer**:
    *   Warm Cream background.
    *   Displays UEN: `202553432E` clearly.
    *   Full address: *Choa Chu Kang Market, Blk 253 Choa Chu Kang Avenue 1, #B1-14 Singapore 680253 (Opp to Prime Mart inside Ageless Salon)*.
    *   WhatsApp contact link: `97505371` with a custom-styled green/gold WhatsApp icon.

---

## 7. Responsive Layout Rules (Mobile & Desktop)

*   **Desktop Grid**: Grid configurations of 3-column layouts for *Why Choose Us*, *Most Loved*, and *Curated Experiences*.
*   **Mobile Layout (Critical Constraint)**:
    *   **NO horizontal swipe carousels** for card sections.
    *   Instead, cards will fall back to a **clean vertical stacked column layout**. This creates a beautiful, continuous editorial scroll that feels organic and premium on mobile devices, ensuring high readability and easy tapping of booking actions.

---

## 8. Technical Setup & Execution Roadmap

### Phase 1: Review & Approval (Current Step)
*   User reviews this updated design concept.
*   Upon approval, we will begin the active coding phase.

### Phase 2: Technical Project Setup
*   **Workspace**: Set up directory `/Users/shrutika/.gemini/antigravity/scratch/shalu-herbal-concept/` as the primary workspace.
*   **Structure**:
    ```
    shalu-herbal-concept/
    ├── index.html
    ├── css/
    │   └── styles.css
    ├── js/
    │   └── app.js
    └── assets/
        ├── logo.png (user provided)
        └── botanical-art/ (SVG assets)
    ```
*   **Logo Asset**: Drop in the preferred logo file at `assets/logo.png` (branding stays 100% original).
