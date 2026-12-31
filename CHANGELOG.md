# Changelog

## 1.3.5 - 2027-01-01

- Show only the settings that apply to the current print mode, text, code, or shape. Ignore edits from hidden fields so switching modes keeps the previous values.
- Count blank and whitespace-only cells as one copy when applying a quantity column. Zero still skips the row. Invalid values leave all row quantities unchanged.
- Update the Code 128 error, empty canvas instructions, and Japanese and English Help, including the Redo shortcut.

## 1.3.4 - 2026-12-27

- The app name stays available as the main heading while you work. A named region makes it easier to navigate to actions for the selected element with assistive technology.

## 1.3.3 - 2026-12-26

- Skip both internal image file inputs in the label editor. Version 1.3.2 only skipped the fallback input. Use Add image to open the desktop picker or the photo and file choices on a phone.

## 1.3.2 - 2026-12-26

- Keep label settings on screen after rotation and skip the invisible image field when tabbing.
- Add Copy version info to Help, with a manual fallback when clipboard access is denied.

## 1.3.1 - 2026-12-02

- Streamline table import and column placement, show sample values on field buttons, and preview records directly beside the label.
- Preserve row quantities and preview position when import settings produce the same table. Reject header-only tables without replacing current data.
- Move the header version to the desktop footer alongside the MIT license and GitHub link. Add the version, UTC build time and full MIT license to Help in both languages.

## 1.3.0 - 2026-11-25

- Generate serial-number merge data with start, increment, minimum digits and prefix/suffix.
- Set copies per data row manually or from a quantity column, including zero to skip; use the same mapping in sheet placement, PDF and preflight.
- Optional text auto-fit with minimum size and overflow warnings.
- Add editable rectangles, rounded rectangles, ellipses and lines, with fill/outline controls and text color.
- Add JAN/EAN-13, EAN-8, UPC-A and generic ITF; validate or complete retail check digits.
- Expand generic A4/Letter presets from 4 to 20 and add 13 manufacturer/product-code layouts from published A-one and HISAGO dimensions.
- Save projects using custom quantities, auto-fit, shapes, non-default text colors or new barcode types with schema 2; read schema 1 as well.
- Refine EAN/UPC guard bars, human-readable digit placement and dimension warnings; preserve shape geometry on save/restore and reset page indexes when importing new data.

## 1.2.0 - 2026-11-25

- Element list, collapsible import settings, fit-to-view, rounded coordinate display, print preflight report, drag selection with Undo, opt-in local recovery and image replacement.
- Cancel interrupted sheet-selection gestures; ignore stale recovery confirmations; flag empty text and estimate image resolution using the actual fit mode.

- Fix stale mobile selection actions on navigation; compact the canvas toolbar and file-drop copy; move mobile image source selection into a dialog.

- Keep workflow tabs directly below the header after the first navigation, move project actions to the header and keyboard shortcuts to Help, streamline text and geometry controls and used-position actions.

- Simplify the introductory copy and mobile workflow, collapse project files by default, and reduce decorative cards and shadows.
- Publish a versioned GitHub Release with both validated standalone HTML variants after successful main deployment.

- Correct QR alignment positions, validate every printable merge/code value, reject malformed CSV/TSV, and allow explicit delimiter selection.
- Enforce grid limits, restore full reset Undo state, reject duplicate element IDs, remove image hitbox color from print, omit fully used sheets, and bound accumulated JPEG memory.

- Hide the informational page footer at the existing smartphone breakpoint and move the unchanged build information to the end of Help. Preserve native disclosure and dialog dismissal.

## 1.1.4 - 2026-10-11

- Pause background scrolling while Help, paper-layout saving, calibration saving, or confirmation dialogs are open. Resume ordinary page scrolling when the last modal closes.
- Preserve existing dialog sizing, internal scrolling, safe-area spacing, actions, focus handling, and the local-processing shield's appearance and visibility.
- Add Japanese/English Help guidance and source/all-release-variant modal regression contracts without changing label editing, data handling, project files, or PDF generation.

## 1.1.3 - 2026-10-09

- Normalize icon brand color and exact 25% background corner radii without changing artwork.
- Rebuild matching header, favicon, download alias, and self-extract representations.

## 1.1.2 — 2026-10-07

- Show an unavailable measurement (—) instead of NaN or Infinity while a Paper dimension draft is empty or non-finite. Keep field validation, unfinished inputs, committed geometry, and export guards unchanged.
- Add Japanese/English and mm/in regressions through the real input, change, and blur handlers for all four paper/label dimensions.

## 1.1.1 — 2026-10-07

- Standardize header target-language labels to EN / JA with localized accessible names and tooltips, and synchronize the visible version badge with v1.1.1.

## 1.1.0 — 2026-10-05

- Added Japanese/English horizontal and vertical selected-frame centering in physical units, with one-step Undo/Redo and no-op PDF/history preservation.
- Fixed blank, malformed, non-finite and non-positive editor size entries changing committed geometry; invalid commits now restore the displayed value with field-local feedback.
- Fixed stale move/resize events overwriting Undo/Redo state. Layout/project/selection context changes also retire active gestures and long-press ownership without storing partial drags.
- Added all-variant production-function/event regressions. No dependency, project-schema or barcode algorithm changes.


## [1.0.1] - 2026-10-04

### Fixed
- Preserve label elements and used positions while editing temporary, empty, or invalid paper values. Commit the combined valid layout on change/blur; flag invalid fields locally.
- Preserve all CSV columns when duplicate, empty, or explicitly suffixed headers collide.
- Ignore obsolete CSV, paste, project, and image import completions. Project restore retires pending imports and PDF jobs.
- Tie PDF results and immutable page/count metadata to one frozen print job; clear export eligibility after printable changes or pending paper edits.
- Honor the current sanitized filename when saving either PDF kind.
- Keep calibration controls labelled in millimetres when paper/editor dimensions use inches.
- Scope editor shortcuts to the active label canvas, retain focus after keyboard slot toggles, and prevent stale delete Undo from duplicating elements.
- Generate the root HTML download from the same bytes as the readable build.

### Verification
- Added request-race, layout-edit, keyboard/focus, Undo, PDF-generation, and release-parity regressions. Run the seven existing cores and new behaviors against source, readable HTML, the root download, and the decompressed self-extract payload.
- Removed a machine-specific icon test fixture path while retaining the original canonical icon checksum.

## [1.0.0] - 2026-09-17

### Added
- Added a smartphone-only fixed selection action bar above the workflow tabs for Edit, Duplicate, Bring Front, Send Back, and Delete.
- Added a Snap on/off control beside the safe-area control.
- Added Alt as a temporary snap bypass while dragging; Shift + Arrow continues to nudge by 1 mm while plain Arrow nudges by 0.2 mm.
- Added a touch long-press context menu for element editing, duplication, layer order, and deletion.

### Changed
- Long-press detection now waits for a stationary touch before opening the menu and cancels cleanly when the pointer starts dragging.
- Mobile page bottom padding and toast placement adapt when the fixed selection action bar is visible.
- Promoted the release candidate to the v1.0.0 stable release.

### Fixed
- Prevented the touch long-press release itself from activating a context-menu action by opening the menu away from the finger and delaying menu activation until after release.

## [0.9.0] - 2026-09-17

### Changed
- Promoted the app to the v0.9.0 release candidate.
- Froze major feature additions for final regression across desktop, mobile, Japanese, English, project files, sheet composition, and PDF output.
- Added dedicated regression coverage for the v0.8.2 mobile edit, delete Undo, touch resize hit targets, and snap guides.

### Fixed
- Restored the missing snap-guide state initialization and `SNAP_TOLERANCE_MM` constant so element dragging cannot fail at runtime.
- Fixed the standalone build artifact so the template-standard embedded asset bundle placeholder is always resolved, preventing startup from stopping before UI initialization.

## [0.8.2] - 2026-09-17

### Added
- Added a mobile text-edit action button that appears when a text element is selected.
- Added toast-based Undo after deleting an element.
- Added center and edge snap guides while moving elements on the label canvas.

### Changed
- Enlarged invisible resize hit targets so corner resizing is easier on touch devices.
- Updated in-app help and version references for v0.8.2.

## [0.8.1] - 2026-09-17

### Added

- Double-click a fixed text element on the label canvas to jump to the text editor and select the full value for immediate replacement.
- Double-click a merge-data text element to focus its data-field selector without breaking the field binding.

### Changed

- Help copy now documents direct text editing from the canvas.
- App version advanced to v0.8.1.

## [0.8.0] - 2026-09-17

### Added

- Contextual canvas toolbar with icon actions for duplicate, bring front, send back, and delete.
- Keyboard-focusable label canvas so Delete / Backspace and arrow-key editing work reliably after selecting an element.
- Move cursor across the full element frame plus resize cursors on the four corner handles.
- Additional local/system font choices: Meiryo, Yu Gothic, Yu Mincho, Hiragino Kaku Gothic, Hiragino Mincho, and rounded Gothic fallbacks.
- Clear merge-data entry points in both the label tools panel and canvas toolbar, with loaded row/column status.

### Changed

- Element actions moved out of the lower inspector section and next to the canvas where they are easier to reach.
- Merge-data setup now switches to merge mode and scrolls directly to the data source controls.
- Help and editor copy now describe the refined selection and data-merge workflow.
- App version advanced to v0.8.0.

All notable changes to this project are documented here.

## [0.7.0] - 2026-09-16

### Added

- Portable `.labelsheet.json` project files containing paper settings, label elements, embedded image data, parsed merge data, used first-sheet positions, and print output settings.
- Project open/save controls plus drag-and-drop project restore.
- `schemaVersion: 1` validation with separate errors for invalid JSON, unsupported schema versions, and incomplete project structure.
- Project restore resets editor history to the restored state and clears generated PDF blobs while keeping browser-only processing.

### Changed

- Help, README, specification, and roadmap now describe project save / restore.
- App version advanced to v0.7.0.

## [0.6.0] - 2026-09-16

### Added

- Final Output step with print summary and page-by-page preview.
- X/Y print calibration from -10.0 mm to +10.0 mm in 0.1 mm steps.
- Named calibration presets stored locally in the browser.
- One-page calibration PDF with label outlines, center marks, and slot numbers.
- 300 dpi page rasterization and a local PDF writer for print-ready output.
- A4, Letter, and custom physical PDF page sizes.
- Progress, success, save, and failure states for PDF generation.
- Editable PDF output filename and explicit 100% / Actual Size print guidance.

### Changed

- Output navigation is now a working step instead of a future placeholder.
- Final preview applies the same calibration offsets used in generated PDFs.
- Generated PDF completion details now re-render in the selected language after switching Japanese / English.
- README, Help, product specification, and roadmap now describe the v0.6.0 PDF Output milestone.

## [0.5.0] - 2026-09-16

### Added

- Full-sheet composition preview using the configured physical label geometry.
- Manual used-position toggles on the first sheet for partially used label stock.
- Mark-all-available, mark-all-used (with confirmation), and invert-selection actions.
- Automatic fill order that skips used positions while preserving repeat/data-merge order.
- Multi-page calculation with page 2 and later treated as fresh sheets.
- Page navigation, per-page placement status, and keyboard-operable sheet slots.

### Changed

- Sheet navigation is now a working step instead of a future placeholder.
- Shared label rendering now accepts explicit data rows so sheet previews can render merged rows accurately.
- README, Help, product specification, and roadmap now describe the v0.5.0 Sheet Composition milestone.

## [0.4.0] - 2026-09-16

### Added

- Local PNG / JPEG / WebP image elements with contain and cover fitting.
- UTF-8 QR Code generation rendered as SVG modules with a four-module quiet zone.
- Code 128 Set B and Code 39 barcode elements rendered as vector bars.
- Fixed values or loaded CSV / TSV fields as QR / barcode sources.
- Type-specific barcode validation and QR minimum-size warnings.
- Shared move, resize, duplicate, layering, and Undo / Redo behavior for text, image, QR, and barcode elements.
- QR Code trademark notice in Help and documentation.

### Changed

- Label editor and inspector now switch controls by element type.
- Product copy, Help, README, and specification now describe the v0.4.0 Image / QR / Barcode milestone.

## [0.3.0] - 2026-09-16

### Added

- UTF-8 / UTF-8 BOM / Shift_JIS CSV and TSV loading with automatic encoding detection and manual override.
- Drag & drop data-file loading plus pasted tabular data from spreadsheet software.
- CSV parser support for quoted delimiters, escaped quotes, and embedded line breaks.
- Unique normalization for duplicate or blank column names.
- Repeat-label and data-merge content modes.
- Compact data preview with row navigation.
- Data-field text elements that resolve the selected CSV/TSV column against the active preview row.
- Inspector controls for switching between fixed text and data fields.

### Changed

- Label editor copy, Help, README, and product specification now describe the v0.3.0 Data Merge milestone.
- Previous milestone tests now validate behavior independently from the current app version so regression suites remain reusable.

## [0.2.0] - 2026-09-16

### Added

- SVG one-label editor using physical label dimensions.
- Text elements with move, four-corner resize, duplicate, delete, bring-to-front, and send-to-back actions.
- Generic system font categories, point size, bold, horizontal/vertical alignment, and text wrapping.
- Direct X/Y/width/height editing in the current mm/in display unit.
- 50–300% canvas zoom, explicit pan mode, and safe-area guide.
- 50-step Undo / Redo history plus keyboard delete, nudge, and Escape selection clearing.
- Smartphone one-column editor foundation while preserving the four-tab workflow.
- New supplied canonical application icon reused by favicon and upper-left app icon.

### Changed

- Help, header copy, README, and product specification now describe the v0.2.0 Label Editor milestone.
- Paper-layout regression coverage remains active.

## [0.1.0] - 2026-09-16

### Added

- Initial Label Sheet Maker application foundation based on the latest Browser Kitty single-HTML template.
- Four-step Paper / Label / Sheet / Output workflow navigation.
- A4, Letter, and custom paper sizes.
- Millimetre and inch display modes with millimetre-based internal geometry.
- Manufacturer-neutral built-in label-sheet presets.
- Live SVG sheet preview with label numbering and calculated remaining margins.
- Layout validation for invalid dimensions and paper overflow.
- Named custom layout presets saved locally in the browser.
- Japanese and English UI.
- Smartphone bottom page tabs and safe-area-aware layout.
- Browser Kitty local-processing help and privacy copy.
