# InjureFree Mobile — UI refresh

Design proposal for `injurefree-mobile`. Nothing in the app has been changed yet.

| File | What it is |
|---|---|
| `index.html` | The design board. Open it in a browser: direction, foundations, before/after components, six screen mockups. |
| `tokens.ts` | Proposed replacement for `styles/colors.ts` + `styles/fonts.ts`, with legacy aliases. |
| `README.md` | This file: rules and the file-by-file implementation map. |

The logos are copied into `assets/` (from `injurefree-mobile/assets/`), so this folder is self-contained and can be hosted on its own (e.g. GitHub Pages). The Manrope title font loads from Google Fonts; offline it falls back to the system font.

## Direction

1. **Status is the only loud colour.** Red / amber / green mean clearance status or an error, nothing else. Lavender shadows, orange filter chips and blurred blob backgrounds are removed.
2. **Mint carries ink, not white.** White on `#4DC591` is 2.2:1. Ink `#191B32` on mint is 7.8:1. Green *text* on white uses `#0A7A50`.
3. **Flat surfaces, one border.** Grey canvas, white cards with a 1px border. Shadows only on the FAB and sheets.
4. **Sized for thumbs.** Controls 48–52pt. Body text 15, names 17, titles 28.

## Rules

- Never show status by colour alone; always a labelled `StatusPill`.
- `ICON_MUTED` (`#9295A3`) is for chevrons and decorative icons only, never text.
- One primary (mint) button per screen. Everything else is `ghost` (white, bordered) or a text link.
- Field labels sit above the field, 13/600. No placeholder-only fields.
- Two to four fixed options → segmented control. More → select.
- Edit headers use labelled pill buttons (Edit / Save / Discard), never bare icons.

## Implementation map

### Pass 1 — tokens and primitives (restyles most of the app, no screen edits)

| File | Change |
|---|---|
| `styles/colors.ts`, `styles/fonts.ts` | Replace with `tokens.ts` contents. Legacy keys are aliased. |
| `App.tsx` | Add `Manrope_700Bold`, `Manrope_800ExtraBold` to the existing `useFonts` call (`@expo-google-fonts/manrope`). |
| `components/ui/Text.tsx` | `h1–h4` use `FONT_FAMILY.DISPLAY_*` instead of `fontWeight: 'bold'`. |
| `components/ui/Button.tsx` | Height 52 (`sm` 36, pill), radius 14, 16/700 title. Solid: mint background, **ink** text and spinner. Outline → white fill, `BORDER_STRONG` border, ink text. |
| `components/ui/Input.tsx` | Height 52, radius 12, `BORDER_STRONG` border, 2px ink border on focus, label 13/600 `INK_2`. |
| `components/ui/ListCard.tsx` | Radius 16, 1px `BORDER`, no shadow/elevation, padding 14/16, gap 10, gutter 20. |
| `components/ui/Tab.tsx` | Scrollable pill chips (36pt, active = ink fill, white text). Badge unchanged. |
| `components/ui/FAB.tsx`, `SpeedDial.tsx` | 56pt, radius 18, mint with ink icon, `ELEVATION.floating`. |
| `components/ui/EmptyState.tsx` | Icon circle → `SUNKEN`; text colours from tokens (aliases cover it). |
| `pages/BottomTabs/Layout.tsx` | Tab bar: white, 1px top border, label 11/600, active label ink, active icon in a 56×30 `MINT_TINT` pill with `GREEN_TEXT` icon. Scene background `CANVAS`. |

Audit after pass 1: solid buttons that pass an explicit white icon/title colour (`color: '#fff'`, `COLORS.WHITE`) need switching to ink. `grep -rn "fff\|WHITE" pages components | grep -i "button\|icon"` finds them. Buttons with a custom `color` (red delete, SMCC blue) keep white text.

### Pass 2 — new shared components

| New component | Replaces |
|---|---|
| `ui/StatusPill` | Red/orange athlete names in `ReportListItem`, the offline status box, `RtpViewerListItem` status. |
| `ui/ScreenHeader` | Back + title + subtitle + Edit/Save/Discard block copy-pasted in `ReportForm`, `TeamForm`, `AthleteForm` (the open "PageHeader" TODO). Also the large-title variant for tab roots. |
| `ui/GroupedList` + `GroupedRow` | Outlined `Button` rows in `Profile/Index`, `Compliance/Index`, `Admin/Index`, and the rows in `MoreMenuSheet`. |
| `ui/SegmentedControl` | Athletes/Teams switch, `RadioInput` for short option sets. |

Also: delete `BlurBackground` / `BlurBackground2` usage (plain `CANVAS` or white), and flatten both `SearchBar.tsx` files (sunken field + bordered filter button with a count; filter chips `SUNKEN` instead of `TERTIARY`).

### Pickers, sheets and feedback (part of pass 2)

Everything that opens over a screen uses one shell: `ui/BottomSheet` restyled with a 24pt top radius, grab handle, title row (title left, text action right) and at most one primary button.

| Mockup | File | Change |
|---|---|---|
| Select, opened | `components/form/Select.tsx` | Replace the `react-native-select-dropdown` centred popup with the sheet: sunken search field, 52pt option rows, bold + check for the current value, "Clear" in the sheet header (removes the second icon in the field). |
| Multi-select, opened | `components/form/MultiSelect.tsx` | Move from the centred `Modal` to the same sheet; add "N selected", "Clear all" and a Done button; checked box = mint fill, ink tick. |
| Date picker, opened | `components/form/DatePicker.tsx` | Sheet with Today / Yesterday chips above the calendar. iOS: keep the native inline picker inside the sheet with `accentColor` mint. Android: currently `DateTimePickerAndroid` (system dialog); matching the mockup needs a JS calendar, otherwise leave native. |
| Time picker, opened | `components/form/TimePicker.tsx` | Same shell with Now / 15 min ago / 1 hr ago chips. Same iOS / Android note as the date picker. |
| Add menu, opened | `components/ui/SpeedDial.tsx` | 48pt white tiles with white 15/600 labels over a dark scrim; Report Incident nearest the button; FAB becomes a close button. |
| Filters, opened | `Reports/List/components/SearchDrawer.tsx` | Drawer → sheet, same fields two-up; RTP/L status as chips; Search primary, "Clear filters" as a header link. |
| Attach photo, opened | `components/form/FilePicker.tsx` | Existing sheet restyled with `GroupedRow`s and a Cancel button. |
| Validation and toasts | `components/form/InputError.tsx`, `ui/Input.tsx`, `App.tsx` | 2pt red border + icon and message under the field; required asterisk in `InputLabel`. One ink toast style via a custom `config` on the existing `react-native-toast-message` `<Toast />`. |

Destructive confirmations (`Alert.alert`) stay native.

### Offline mode (part of pass 2)

The app already queues incident reports in Realm (`QUEUED → PENDING → ERROR`) and sends them from `OfflineResume`. These changes only make that visible.

| Mockup | File | Change |
|---|---|---|
| Global strip | new `ui/ConnectionStrip`, mounted once in `pages/Layout.tsx` | Ink strip while `useIsConnected()` is false; mint "Back online · sending N reports" while queued forms remain, then hidden. |
| Reports, queued | `Reports/List/InjuryReports/ReportList.tsx`, `ReportListItem.tsx` | "Waiting to send · N" group; pill labels Queued / Sending… / Not sent instead of the raw status; saved time on the card; search + filter dimmed offline. |
| Reports, nothing queued | `components/utils/OfflineNote.tsx` | Rebuild on `EmptyState` (icon, title, message, optional action). All eight current `OfflineNote` usages pick it up. |
| Report form, offline | `Reports/ReportForm/Index.tsx`, `Identification.tsx` | Header subtitle + one hint; last-step button "Save offline"; toast copy "Saved on this device. It will send when you're back online."; Duplicate / Delete / QR dimmed offline instead of erroring after the tap. |
| Back online | `ReportListItem.tsx` | `ERROR` cards show `item.error` on the card and open the form. |
| Online-only screens | Scratchpad, Admin Settings, Pending athletes, RTP viewer | Same empty state with a "Try again" button. |
| Sign in, offline | `pages/Login.tsx` | New state: hint + dimmed buttons while offline. |

### Pass 3 — screen layouts

| Screen | Change |
|---|---|
| `pages/Login.tsx` | Full-width form, labels, "or" divider, neutral SMCC button, links regrouped. |
| `Reports/Index.tsx` | Large-title header with org name + avatar; cards per the mockup. |
| `Reports/ReportForm/Index.tsx` | Segmented progress bar + step label instead of the tab strip; pinned Back / Next bar (the current bottom FAB becomes this bar). |
| `Rosters/*` | Grouped rows with initials; pending-athletes row. |
| `Compliance/Index.tsx` | Dark hero card with progress ring (`react-native-svg`, already installed). |
| `Profile/Index.tsx` | Header + grouped rows. |

## Open questions

- **Clearance pill on roster rows** needs `overall_status` in the athlete list API response; today only reports carry it.
- **Sign out on Profile** is a suggestion; it currently lives in the header.
- **Dark mode** is not in scope. The tokens are named by role, so a dark set can be added later.
