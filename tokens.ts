// InjureFree Mobile — UI refresh tokens (PROPOSAL, not wired into the app).
// Intended to replace injurefree-mobile/styles/colors.ts and styles/fonts.ts.
// Legacy keys are kept as aliases so existing imports keep compiling while
// screens migrate; delete the "legacy aliases" blocks once nothing uses them.

// ───────────── Colour ─────────────
const INK = "#191B32";          // primary text, active chips, focus border
const INK_2 = "#4A4D63";        // body / secondary text, labels      (8.4:1 on white)
const INK_3 = "#6B6F85";        // meta text, placeholders            (4.9:1 on white)
const ICON_MUTED = "#9295A3";   // chevrons, decorative icons ONLY — 3:1, never text

const CANVAS = "#F5F6F8";       // screen background
const SURFACE = "#FFFFFF";      // cards, inputs, sheets, tab bar
const SUNKEN = "#ECEEF2";       // search field, segmented track, neutral chips
const BORDER = "#E2E4EA";       // card borders, dividers
const BORDER_STRONG = "#C5C8D3"; // input + secondary-button borders

const MINT = "#4DC591";         // brand fill. Text on it is INK (7.8:1), never white (2.2:1)
const MINT_PRESSED = "#3DB380";
const MINT_TINT = "#E6F6EE";    // active tab pill, icon tiles, "Cleared" pill
const GREEN_TEXT = "#0A7A50";   // links / green text + icons on white or MINT_TINT

const DANGER = "#C8202B";       // Not cleared, errors, destructive, attention badges
const DANGER_TINT = "#FDECEC";
const CAUTION = "#8A5300";      // Limited
const CAUTION_TINT = "#FFF1D1";
const INDIGO = "#4F55C9";       // second icon-tile colour (replaces lavender #9BA1FF)
const INDIGO_TINT = "#EEEFFF";

export const COLORS = {
  INK, INK_2, INK_3, ICON_MUTED,
  CANVAS, SURFACE, SUNKEN, BORDER, BORDER_STRONG,
  MINT, MINT_PRESSED, MINT_TINT, GREEN_TEXT,
  DANGER, DANGER_TINT, CAUTION, CAUTION_TINT, INDIGO, INDIGO_TINT,

  // legacy aliases → new values
  PRIMARY: MINT,
  SECONDARY: INDIGO,        // was #9BA1FF; audit usages, most were shadows that go away
  TERTIARY: CAUTION,        // was orange #FF7648 (filter chips, "Limited", offline pill)
  BLACK: INK,
  GREY1: INK_3,             // was #9295A3 (3:1) — darkened so existing meta text passes AA
  GREY2: SUNKEN,
  GREY3: INK_2,             // was rgba(25,27,50,.6)
  WHITE: "#fff",
  WARNING: "#FFB017",
  ERROR: DANGER,
  SURFACE_MUTED: SUNKEN,
  DIVIDER: BORDER,
  INPUT_LABEL: INK_2,
  INPUT_ERROR: DANGER,
};

/** Clearance / sync status → pill colours. Use with the new <StatusPill>. */
export const STATUS = {
  notCleared: { fg: DANGER, bg: DANGER_TINT, label: "Not cleared" },
  limited: { fg: CAUTION, bg: CAUTION_TINT, label: "Limited" },
  cleared: { fg: GREEN_TEXT, bg: MINT_TINT, label: "Cleared" },
  neutral: { fg: INK_2, bg: SUNKEN, label: "" }, // Pending sync, role, etc.
};

// ───────────── Type ─────────────
// Display faces are loaded with expo-font (@expo-google-fonts/manrope) and applied
// only in <Text h1–h4> and ScreenHeader. Body text stays on the system font so
// existing fontWeight usages keep working on both platforms.
export const FONT_FAMILY = {
  DISPLAY_BOLD: "Manrope_700Bold",
  DISPLAY_XBOLD: "Manrope_800ExtraBold",
};

export const TYPE = {
  display: { fontFamily: FONT_FAMILY.DISPLAY_XBOLD, fontSize: 28, lineHeight: 34, letterSpacing: -0.5 },
  title: { fontFamily: FONT_FAMILY.DISPLAY_BOLD, fontSize: 20, lineHeight: 26 },
  headline: { fontSize: 17, lineHeight: 22, fontWeight: "600" },
  body: { fontSize: 15, lineHeight: 22 },
  label: { fontSize: 13, lineHeight: 18, fontWeight: "600" },
  caption: { fontSize: 12, lineHeight: 16 },
} as const;

export const FONTS = {
  HEADING1: 28, HEADING2: 22, HEADING3: 20, HEADING4: 17,
  // legacy aliases, remapped onto the smaller scale
  TITLE1: 20, TITLE2: 17, TITLE3: 17,
  BODY1: 15, BODY2: 15, BODY3: 13, SUBCAPTION: 12,
  LABEL: 13, INPUT_FONT: 15,
};

// ───────────── Shape & space ─────────────
export const SPACE = { xs: 4, sm: 8, md: 12, lg: 16, xl: 20, xxl: 24, xxxl: 32 };
export const GUTTER = 20; // horizontal screen padding
export const RADIUS = { control: 12, button: 14, card: 16, hero: 20, pill: 999 };
export const SIZE = { control: 52, search: 48, chip: 36, row: 56, tabBar: 64, touchMin: 48 };

/** Only the FAB and bottom sheets cast a shadow. Cards use a 1px BORDER. */
export const ELEVATION = {
  floating: {
    shadowColor: INK, shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.22, shadowRadius: 20, elevation: 8,
  },
};
