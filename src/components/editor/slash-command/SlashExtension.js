import { Extension } from '@tiptap/core';
import Suggestion from '@tiptap/suggestion';
import getSuggestion from './suggestion';

export const SlashCommands = Extension.create({
  name: 'slash-commands',
  addOptions() {
    return {
      suggestion: {
        char: '/',
        command: ({ editor, range, props }) => {
          props.command({ editor, range });
        },
      },
    };
  },
  addProseMirrorPlugins() {
    return [
      Suggestion({
        editor: this.editor,
        ...this.options.suggestion,
        ...getSuggestion(),
      }),
    ];
  },
});
