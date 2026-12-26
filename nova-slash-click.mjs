import { fitLine, terminalCols } from './nova-terminal-render.mjs';

const PAGE = 16;

export function slashClickLines({ title, items, selected = 0, offset = 0, page = PAGE, cols = 80 } = {}) {
  const width = Math.max(20, cols - 2);
  const visible = items.slice(offset, offset + page);
  const lines = [fitLine(title || 'Click an item', width)];
  visible.forEach((item, i) => {
    const idx = offset + i;
    const label = String(item.label || item.id || '');
    const mark = idx === selected ? '› ' : '  ';
    lines.push(fitLine(`${mark}${label}`, width));
  });
  lines.push(fitLine('Up/Down choose  ·  Enter confirm  ·  click a row  ·  Esc cancel', width));
  return lines;
}

export async function runSlashClickChild(itemsFile, resultFile, { readFileSync, writeFileSync }) {
  let data;
  try { data = JSON.parse(readFileSync(itemsFile, 'utf8')); } catch { process.exit(2); }
  const items = Array.isArray(data.items) ? data.items : [];
  if (!items.length) process.exit(2);
  const stdin = process.stdin;
  let sel = items.findIndex(item => item.id === data.selectedId);
  if (sel < 0) sel = 0;
  let offset = sel >= PAGE ? sel - PAGE + 1 : 0;
  let menuTop = 0;
  let saved = false;
  let pending = '';

  const render = () => {
    const lines = slashClickLines({
      title: data.title || 'Click an item',
      items,
      selected: sel,
      offset,
      page: PAGE,
      cols: terminalCols(),
    });
    let out = saved ? '\x1b8' : '\x1b7';
    saved = true;
    out += lines.map(line => '\x1b[2K' + line).join('\r\n');
    out += '\x1b[0J';
    process.stdout.write(out + '\r');
  };

  const adjust = () => {
    if (sel < offset) offset = sel;
    if (sel >= offset + PAGE) offset = sel - PAGE + 1;
  };

  const finish = (value) => {
    try { stdin.off('data', onData); } catch { }
    try { stdin.setRawMode?.(false); } catch { }
    try { process.stdout.write('\x1b[?1000l\x1b[?1006l'); } catch { }
    try { process.stdout.write(saved ? '\x1b8\x1b[0J\r\n' : '\r\n'); } catch { }
    try { writeFileSync(resultFile, JSON.stringify(value ? { id: value.id } : { cancelled: true })); } catch { }
    process.exit(0);
  };

  const move = (delta) => {
    sel = Math.max(0, Math.min(items.length - 1, sel + delta));
    adjust();
    render();
  };

  const onData = (buf) => {
    pending += buf.toString('utf8');
    const cpr = pending.match(/\x1b\[(\d+);(\d+)R/);
    if (cpr) {
      menuTop = Number(cpr[1]);
      pending = pending.replace(cpr[0], '');
    }
    const text = pending;
    pending = '';
    const clicks = [...text.matchAll(/\x1b\[<(\d+);(\d+);(\d+)([Mm])/g)];
    for (const click of clicks) {
      const btn = Number(click[1]);
      const y = Number(click[3]);
      const press = click[4] === 'M';
      if (!press || btn !== 0) continue;
      const top = menuTop || 1;
      const row = y - top - 1;
      const idx = offset + row;
      if (row >= 0 && idx < Math.min(items.length, offset + PAGE)) {
        return finish(items[idx]);
      }
    }
    const rest = text.replace(/\x1b\[<\d+;\d+;\d+[Mm]/g, '');
    if (rest.includes('\x1b[A') || rest.includes('\x1bOA')) return move(-1);
    if (rest.includes('\x1b[B') || rest.includes('\x1bOB')) return move(1);
    if (rest.includes('\x1b[5~')) return move(-PAGE);
    if (rest.includes('\x1b[6~')) return move(PAGE);
    if (rest.includes('\r') || rest.includes('\n')) return finish(items[sel]);
    if (rest.includes('\x03') || rest === '\x1b' || rest === 'q') return finish(null);
  };

  try { stdin.setRawMode?.(true); } catch { }
  stdin.on('data', onData);
  stdin.resume?.();
  try { process.stdout.write('\x1b[?1000h\x1b[?1006h\x1b[6n'); } catch { }
  render();
}
