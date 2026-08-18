/**
 * Mermaid — official Dripnex plugin.
 * Inserts a mermaid fence. Preview SVG rendering is built into the app.
 * Must be CommonJS (desktop loads it with new Function).
 */

const SNIPPET = ['```mermaid', 'flowchart LR', '  A --> B', '```', ''].join('\n');

function insert(context, text) {
  if (!context.editor || typeof context.editor.insertAtCursor !== 'function') {
    return false;
  }
  context.editor.insertAtCursor(text);
  return true;
}

module.exports = {
  id: 'mermaid',
  name: 'Mermaid',
  version: '0.1.0',
  description: 'Insert a mermaid fence at the cursor. Preview rendering ships with Dripnex.',

  activate(context) {
    const remove = context.menu.add({
      label: 'Insert Mermaid Diagram',
      click: () => insert(context, SNIPPET),
    });

    context.registerCommand(
      { id: 'mermaid:insert', name: 'Insert Mermaid Diagram' },
      () => insert(context, SNIPPET)
    );

    return {
      dispose() {
        remove();
      },
    };
  },
};
