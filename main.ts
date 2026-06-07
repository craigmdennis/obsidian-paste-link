import { Editor, Plugin } from 'obsidian';

export default class PasteLinkPlugin extends Plugin {
	async onload() {
		// Wrap the editor's paste so a URL pasted over a selection becomes a link.
		this.registerEvent(
			this.app.workspace.on('editor-paste', (evt, editor) => {
				this.handlePaste(evt, editor);
			})
		);
	}

	handlePaste(evt: ClipboardEvent, editor: Editor) {
		const selection = editor.getSelection();
		if (!selection) {
			return; // Nothing selected: let the default paste happen.
		}

		const pastedText = evt.clipboardData?.getData('text/plain');
		if (!pastedText || !this.isUrl(pastedText)) {
			return; // Not a URL: let the default paste happen.
		}

		// Replace the selection with a Markdown link instead of pasting raw text.
		evt.preventDefault();
		editor.replaceSelection(`[${selection}](${pastedText.trim()})`);
	}

	isUrl(text: string): boolean {
		const trimmed = text.trim();

		// An explicit protocol or a www. prefix is unambiguous.
		if (/^(https?:\/\/|www\.)/i.test(trimmed)) {
			return true;
		}

		// Otherwise accept a bare domain such as example.com.
		return /^[a-zA-Z0-9][a-zA-Z0-9-]+\.[a-zA-Z]{2,}/.test(trimmed);
	}
}
