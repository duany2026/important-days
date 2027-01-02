# Important Days

Track anniversaries, lunar and solar birthdays, and recurring events in one Markdown note. Cards highlight upcoming dates within 14 days.

[简体中文](./README.md) · [Installation](#installation) · [Privacy and permissions](#privacy-and-permissions) · [Report an issue](https://github.com/duany2026/important-days/issues)

Requires Obsidian 0.15.0 or later on desktop or mobile. The interface follows Obsidian and supports English, Simplified Chinese and Traditional Chinese.

## Get started

Open the heart icon and select **+** to add an anniversary, birthday or recurring event. Double-click a card on desktop or long-press it on mobile to edit or delete it. Highlighting is in the view, not a system notification.

For a lunar birthday, enter the lunar year, which can differ from the Gregorian year. A leap month falls back to the regular month when absent. A monthly event on day 31 uses the last day of a shorter month without changing the requested day for future months.

## Select a note

1. In plugin settings, open **Data and storage → Change**. Choose **Rescan** next to the file path.
2. If several notes have the same name, compare their full paths. Select the intended note and choose **Save**. **Cancel** keeps the previous path.

Changing the path does not move existing entries. If the selected file does not exist, adding an entry creates it.

Card preferences control zodiac, constellation, lunar date and leap-month labels.

```markdown
# Important Days

## Anniversaries
- First concert | 2023-05-20

## Birthdays
- Alex | 1990-08-15 | lunar

## Recurring Events
- Rent | monthly 15
- Review | quarterly 3-15
- Renewal | yearly 05-20
- Team meeting | weekly 5
```

Weekly values run from Monday (1) to Sunday (7). The first quarterly number is the month within the quarter (1–3). The plugin recognizes Simplified Chinese, Traditional Chinese and English headings. If the note changes externally, refresh and check the source before retrying.

## Installation

In Settings → Community plugins → Browse, search for **Important Days**, install and enable it.

For manual installation, download `main.js`, `manifest.json` and `styles.css` from [Releases](https://github.com/duany2026/important-days/releases/latest). Place them directly in `.obsidian/plugins/important-days/` inside your vault. Restart Obsidian and enable **Important Days**. Back up notes and settings first. For manual upgrades, disable the plugin, replace only those three files and keep `data.json`.

## Privacy and permissions

No network requests or access to files outside the vault. Calendar conversion runs locally. Scanning looks for candidate notes in this vault. Entries are stored in the selected note and preferences in `data.json`.

No payment, account, ads or telemetry. Open source under the [MIT license](./LICENSE) by [duany](https://github.com/duany2026).

[Release history](https://github.com/duany2026/important-days/releases)
