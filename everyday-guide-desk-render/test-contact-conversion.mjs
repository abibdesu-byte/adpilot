import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import vm from 'node:vm';

const source = await fs.readFile(new URL('./public/assets/site.js', import.meta.url), 'utf8');
const destination = 'AW-18590229446/pGB1CL2-ysAdEMbHwaBF';

function harness(mode = 'working') {
  const calls = [];
  const layer = [];
  const events = [];
  let handler;
  const window = { dataLayer: layer, location: 'unchanged' };
  if (mode !== 'blocked') window.gtag = (...args) => {
    if (mode === 'throws') throw new Error('Simulated tag failure');
    calls.push(args);
  };
  const document = {
    body: { dataset: { topic: 'name-change' } },
    addEventListener: (name, callback) => { if (name === 'click') handler = callback; },
    dispatchEvent: (event) => { events.push(event); }
  };
  class CustomEvent { constructor(type, init) { this.type = type; this.detail = init.detail; } }
  vm.runInNewContext(source, { window, document, CustomEvent });
  function click(href = 'tel:+15755776846', matches = true) {
    const link = { dataset: { call: 'hero' }, getAttribute: name => name === 'href' ? href : null };
    let prevented = false;
    handler({ target: { closest: () => matches ? link : null }, preventDefault: () => { prevented = true; } });
    assert.equal(prevented, false, 'Call link should retain its native behavior');
  }
  return { window, calls, layer, events, click };
}

const normal = harness();
assert.equal(normal.calls.length, 0, 'Loading the script must not record a conversion');
normal.click();
assert.equal(normal.calls.length, 1, 'One conversion command per telephone click');
assert.equal(normal.calls[0][0], 'event');
assert.equal(normal.calls[0][1], 'conversion');
assert.equal(normal.calls[0][2].send_to, destination);
normal.calls[0][2].event_callback();
assert.equal(normal.window.location, 'unchanged', 'Callback must not dial a second time');
assert.equal(normal.layer[0].event, 'help_desk_call_click');
assert.deepEqual(Object.keys(normal.layer[0]).sort(), ['action', 'event', 'placement', 'topic']);
assert.equal(normal.events[0].type, 'egd:call-click');
normal.click('/privacy/');
normal.click('tel:+15755776846', false);
assert.equal(normal.calls.length, 1, 'Unrelated links must not count');
for (const mode of ['blocked', 'throws']) {
  const test = harness(mode);
  assert.doesNotThrow(() => test.click(), `Dialer must still work when tag is ${mode}`);
  assert.equal(test.layer.length, 1);
  assert.equal(test.window.location, 'unchanged');
}
console.log(JSON.stringify({ status: 'passed', destination, liveConversionsSent: 0 }));
