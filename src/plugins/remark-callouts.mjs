/**
 * remark-callouts — turn GitHub/Obsidian style alerts into styled asides.
 *
 *   > [!theorem] 柯西积分公式
 *   > 如果 $f$ 在简单闭曲线内解析……
 *
 * The blockquote keeps its children (so inline math still works); we only
 * rename the node to <aside class="callout callout--theorem"> and pull the
 * `[!type] title` marker out of the first paragraph.
 */
import { visit } from 'unist-util-visit';

const TYPES = {
  theorem: '定理',
  definition: '定义',
  formula: '公式',
  example: '例题',
  pitfall: '易错',
  warning: '易错',
  danger: '易错',
  tip: '提示',
  note: '提示',
  info: '提示',
  syllabus: '考纲',
  important: '重点',
};

const ALIAS = {
  warn: 'pitfall',
  error: 'pitfall',
  success: 'tip',
  question: 'note',
  quote: 'note',
};

const marker = /^\[!([a-zA-Z-]+)\](?:[ \t]+([^\n]*))?/;

export default function remarkCallouts() {
  return (tree) => {
    visit(tree, 'blockquote', (node) => {
      const first = node.children?.[0];
      if (!first || first.type !== 'paragraph') return;

      const text = first.children?.[0];
      if (!text || text.type !== 'text') return;

      const match = marker.exec(text.value);
      if (!match) return;

      let type = match[1].toLowerCase();
      type = ALIAS[type] ?? type;
      const known = Object.prototype.hasOwnProperty.call(TYPES, type);
      if (!known) return;

      const title = (match[2] ?? '').trim();
      const rest = text.value.slice(match[0].length).replace(/^[ \t]+/, '');
      text.value = rest;

      /* The marker line is usually its own paragraph, so drop it once the
         marker (and optional title) has been lifted out. Keep it if more
         inline content follows on the same line. */
      if (!rest.trim() && first.children.length === 1) {
        node.children.shift();
      }

      /* Title is a sibling paragraph of the body, never nested inside one. */
      node.children.unshift({
        type: 'paragraph',
        data: { hProperties: { className: ['callout__title'] } },
        children: [{ type: 'text', value: title || TYPES[type] }],
      });

      node.data = {
        ...(node.data ?? {}),
        hName: 'aside',
        hProperties: {
          ...(node.data?.hProperties ?? {}),
          className: ['callout', `callout--${type}`],
          'data-callout': type,
        },
      };
    });
  };
}
