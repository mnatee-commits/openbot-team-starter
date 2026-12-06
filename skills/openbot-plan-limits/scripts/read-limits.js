const windows = await cua.listWindows();
// A hidden or covered OpenBot can list two windows with the same title and size:
// one is an empty shell, the other holds the page. Pick by content, not by is_on_screen.
const candidates = windows.filter(w =>
  w.app_name === 'OpenBot' && w.title === 'OpenBot' &&
  w.bounds.width > 500 && w.bounds.height > 350
);
if (!candidates.length) return { status: 'select_main_window', count: 0 };

let app = null;
async function readRings() {
  const state = await app.getState({
    query: 'Open usage', tree_format: 'elements', include_screenshot: false, max_depth: 5
  });
  return state.elements.filter(e =>
    e.role === 'AXButton' && /^.+ usage: .+\. Open usage$/.test(e.label)
  );
}
function title(button) {
  return button.label.split(' usage: ')[0];
}

const withRings = [];
for (const w of candidates) {
  app = await cua.getApp({ pid: w.pid, windowId: w.window_id });
  const found = await readRings();
  if (found.length) withRings.push({ w, app });
}
if (!withRings.length) return { status: 'no_visible_usage_rings', windows: candidates.length };
if (withRings.length !== 1) return { status: 'select_main_window', count: withRings.length };
const target = withRings[0].w;
app = withRings[0].app;

const first = await readRings();
if (!first.length) return { status: 'no_visible_usage_rings' };
const rows = [];
for (const original of first) {
  const name = title(original);
  const current = await readRings();
  const at = current.findIndex(e => title(e) === name);
  if (at < 0) {
    rows.push({ name, status: 'ring_disappeared' });
    continue;
  }
  const button = current[at];
  let previous = current[at - 1];
  let neighbor = previous || current[at + 1];
  const row = { ring: button.label, details: [] };
  if (!previous) {
    // First ring: Shift+Tab from the next ring does not show its details.
    // Tab from the button just before it in the page does.
    const all = (await app.getState({
      tree_format: 'elements', include_screenshot: false, max_depth: 5
    })).elements;
    const i = all.findIndex(e => e.role === 'AXButton' && e.label === button.label);
    const before = i > 0 ? all.slice(0, i).reverse().find(e => /Button$/.test(e.role)) : null;
    if (before) {
      previous = before;
      neighbor = before;
    } else {
      neighbor = (await readRings())[at + 1];
    }
  }
  if (neighbor) {
    try {
      await app.pressKey(previous ? 'tab' : 'shift+tab', neighbor.element_token);
      const providers = name.split(' and ');
      // The details of the ring before can stay up for a moment: wait for this ring's own.
      for (let attempt = 0; attempt < 3 && !row.details.length; attempt++) {
        await cua.sleep(650);
        const groups = await app.query({ role: 'group', text: 'resets' });
        row.details = groups.map(g => g.label || g.value || '').filter(label =>
          label.includes('% left') && /\bresets\b/i.test(label) &&
          providers.includes(label.split(', ')[0])
        );
      }
    } catch {
      row.status = 'details_unavailable';
    }
  }
  rows.push(row);
}
// windowHidden true: the ring labels are still read, but details (reset time) need a visible window.
return { observedAt: new Date().toISOString(), windowHidden: !target.is_on_screen, rows };
