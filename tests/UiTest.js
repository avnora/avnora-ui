import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import path from 'node:path';
import { Tokens, UI } from '../core/index.js';

test('Tokens expose brand colors', () => {
  assert.equal(Tokens.products.avnora, '#EF6505');
  assert.equal(Tokens.products.php, '#9764E1');
});

test('UI switches dark and light themes', () => {
  UI.setTheme('light');
  assert.equal(UI.palette().bg, '#F8F9FA');
  UI.setTheme('dark');
  assert.equal(UI.palette().bg, '#0B0D0E');
});

test('UI.forProduct switches accent color', () => {
  assert.equal(UI.forProduct('php'), '#9764E1');
  assert.equal(UI.palette().accent, '#9764E1');
  UI.forProduct('avnora');
});

test('UI.toCssVars exports CSS custom properties', () => {
  assert.match(UI.toCssVars(), /--nx-bg:/);
  assert.match(UI.toCssVars(), /--nx-accent:/);
});

test('UI.button renders primary and secondary variants', () => {
  assert.match(UI.button('Save'), /nx-btn-primary/);
  assert.match(UI.button('Cancel', { variant: 'secondary' }), /nx-btn-secondary/);
});

test('UI.badge escapes XSS and renders pill', () => {
  const b = UI.badge('<v1>');
  assert.match(b, /&lt;v1&gt;/);
});

test('UI.card renders title and body', () => {
  assert.match(UI.card('Stats', '<p>OK</p>'), /nx-card/);
});

test('UI.input renders name, type, and placeholder', () => {
  assert.match(UI.input('email', { type: 'email', placeholder: 'you@avnora.dev' }), /type="email"/);
});

test('UI.alert renders role="alert" and level', () => {
  assert.match(UI.alert('Done', 'success'), /role="alert"/);
});

test('UI.table renders headers and rows', () => {
  assert.match(UI.table(['ID', 'Name'], [['1', 'Avnora']]), /<th.*ID/);
});

test('UI.modal renders dialog open and closed', () => {
  assert.match(UI.modal('Confirm', 'Sure?', true), /display:flex/);
  assert.match(UI.modal('Confirm', 'Sure?', false), /display:none/);
});

test('UI.drawer renders left or right side', () => {
  assert.match(UI.drawer('Menu', 'Links', 'left'), /nx-drawer-left/);
});

test('UI.tabs marks active tab aria-selected', () => {
  assert.match(UI.tabs(['One', 'Two'], 1), /aria-selected="true"/);
});

test('UI.accordion renders details/summary', () => {
  assert.match(UI.accordion('FAQ', 'Answer', true), /<details class="nx-accordion" open>/);
});

test('UI.toast renders status role', () => {
  assert.match(UI.toast('Copied', 'info'), /role="status"/);
});

test('UI.tooltip renders title attribute', () => {
  assert.match(UI.tooltip('?', 'Help text'), /title="Help text"/);
});

test('UI.avatar extracts uppercase initials', () => {
  assert.match(UI.avatar('Imran Dev'), />ID<\/span>/);
});

test('UI.spinner renders progressbar role', () => {
  assert.match(UI.spinner(32), /width:32px/);
});

test('UI.skeleton renders placeholder dimensions', () => {
  assert.match(UI.skeleton('80%', '20px'), /width:80%/);
});

test('UI.progress clamps percentage 0..100', () => {
  assert.match(UI.progress(150), /aria-valuenow="100"/);
  assert.match(UI.progress(-10), /aria-valuenow="0"/);
});

test('UI.breadcrumb joins items cleanly', () => {
  assert.match(UI.breadcrumb(['Home', 'Docs']), /Home<\/span> \/ <span>Docs/);
});

test('UI.pagination displays current and total pages', () => {
  assert.match(UI.pagination(2, 5), /Page 2 of 5/);
});

test('UI.select renders option elements', () => {
  assert.match(UI.select('env', ['dev', 'prod']), /<option value="prod">prod<\/option>/);
});

test('UI.checkbox renders checked state', () => {
  assert.match(UI.checkbox('agree', 'I agree', true), /checked/);
});

test('UI.switchToggle renders role="switch"', () => {
  assert.match(UI.switchToggle('dark', 'Dark Mode', true), /role="switch"/);
});

test('UI.textarea renders rows and name', () => {
  assert.match(UI.textarea('bio', 'Tell us...', 6), /rows="6"/);
});

test('UI.codeBlock escapes HTML inside code', () => {
  assert.match(UI.codeBlock('<div>hi</div>', 'html'), /&lt;div&gt;hi&lt;\/div&gt;/);
});

test('UI.statCard and UI.emptyState render cleanly', () => {
  assert.match(UI.statCard('Users', '1,200', '+12%'), /nx-stat/);
  assert.match(UI.emptyState('No Data', 'Create your first item'), /nx-empty/);
});

test('UI.navbar, UI.footer, and UI.grid render layout primitives', () => {
  assert.match(UI.navbar('AVNORA', [{ label: 'Docs', href: '/docs' }]), /<nav><a href="\/docs">Docs<\/a><\/nav>/);
  assert.match(UI.footer('© 2026 AVNORA'), /nx-footer/);
  assert.match(UI.grid(4, '<div>A</div>'), /repeat\(4,1fr\)/);
});

test('AvnoraUI CLI tokens and about commands run cleanly', () => {
  const root = path.resolve(import.meta.dirname, '..');
  const tok = spawnSync('node', ['avnora', 'tokens'], { cwd: root, encoding: 'utf8' });
  assert.equal(tok.status, 0);
  assert.match(tok.stdout, /#EF6505/);
  const abt = spawnSync('node', ['avnora', 'about'], { cwd: root, encoding: 'utf8' });
  assert.equal(abt.status, 0);
});
