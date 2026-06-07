# Paste Link

Convert selected text into a Markdown link when you paste a URL over it.

Select some text, copy a URL, and paste — the text becomes `[text](url)` instead of being overwritten. Paste anything that isn't a URL, or paste with nothing selected, and Obsidian behaves exactly as normal.

## Usage

1. **Select** some text in your note (e.g. `click here`).
2. **Copy** a URL to your clipboard (e.g. `https://example.com`).
3. **Paste** (`Cmd`/`Ctrl` + `V`) while the text is still selected.

The selection becomes a link:

```markdown
[click here](https://example.com)
```

URLs are recognised in these forms:

- `https://example.com`
- `http://example.com`
- `www.example.com`
- `example.com`

## Installation

### From Community Plugins

Once the plugin is available in the Obsidian Community Plugins directory:

1. Open **Settings → Community plugins**.
2. Select **Browse** and search for **Paste Link**.
3. Select **Install**, then **Enable**.

### Manual installation

1. Download `main.js` and `manifest.json` from the [latest release](https://github.com/craigmdennis/obsidian-paste-link/releases/latest).
2. Create the folder `<your-vault>/.obsidian/plugins/paste-link/`.
3. Copy both files into that folder.
4. Reload Obsidian and enable **Paste Link** under **Settings → Community plugins**.

## Development

```bash
npm install
npm run dev    # watch and rebuild on change
npm run build  # type-check and produce a production main.js
```

To test inside a vault, clone or symlink this repo into `<your-vault>/.obsidian/plugins/paste-link/` and run `npm run dev`.

## How it works

The plugin listens for the editor's `editor-paste` event. On each paste it checks whether text is selected and whether the clipboard holds a URL. When both are true it cancels the default paste and replaces the selection with a Markdown link; otherwise it does nothing and the normal paste proceeds.

## Releasing

`manifest.json` and `versions.json` are kept in sync by the `npm version` hook:

```bash
npm version patch   # or minor / major
git push --follow-tags
```

Pushing the tag triggers `.github/workflows/release.yml`, which builds the plugin and creates a draft GitHub release with `main.js` and `manifest.json` attached. Publish that release so the tag matches the manifest version.

## License

[MIT](LICENSE) © Craig Dennis

## Support

If you run into a problem or have an idea, please [open an issue](https://github.com/craigmdennis/obsidian-paste-link/issues).

If you find the plugin useful, you can [buy me a coffee](https://buymeacoffee.com/craigmdennis) ☕.
