/**
 * AvnoraUI Core - Zero-Dependency UI Component Primitives
 */
import { Tokens } from './Tokens.js';

function esc(v) {
  return String(v ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

export const UI = {
  _theme: 'dark',
  _product: 'avnora',
  setTheme(mode) { this._theme = mode === 'light' ? 'light' : 'dark'; },
  forProduct(product) { this._product = product; return Tokens.products[product] || Tokens.products.avnora; },
  palette() {
    const base = { ...Tokens.themes[this._theme] };
    if (Tokens.products[this._product]) base.accent = Tokens.products[this._product];
    return base;
  },

  toCssVars() {
    const t = this.palette();
    return `:root{--nx-bg:${t.bg};--nx-surface:${t.surface};--nx-border:${t.border};--nx-text:${t.text};--nx-accent:${t.accent};}`;
  },

  button(label, { variant = 'primary', accent = null } = {}) {
    const t = this.palette();
    const bg = variant === 'primary' ? (accent || t.accent) : t.surface;
    const fg = variant === 'primary' ? t.onAccent : t.text;
    return `<button class="nx-btn nx-btn-${esc(variant)}" style="background:${bg};color:${fg};border:1px solid ${t.border};border-radius:8px;padding:10px 16px;font-weight:600;cursor:pointer;">${esc(label)}</button>`;
  },

  badge(text, color = null) {
    const t = this.palette();
    const c = color || t.accent;
    return `<span class="nx-badge" style="display:inline-block;padding:3px 10px;border-radius:999px;font-size:12px;font-weight:600;border:1px solid ${c};color:${c};">${esc(text)}</span>`;
  },

  card(title, body) {
    const t = this.palette();
    return `<div class="nx-card" style="background:${t.surface};border:1px solid ${t.border};border-radius:12px;padding:20px;"><h3 style="margin:0 0 8px;color:${t.text};">${esc(title)}</h3><div style="color:${t.muted};">${body}</div></div>`;
  },

  input(name, { type = 'text', placeholder = '', value = '' } = {}) {
    const t = this.palette();
    return `<input class="nx-input" type="${esc(type)}" name="${esc(name)}" placeholder="${esc(placeholder)}" value="${esc(value)}" style="width:100%;background:${t.sunken};color:${t.text};border:1px solid ${t.border};border-radius:8px;padding:10px 12px;" />`;
  },

  alert(message, level = 'info') {
    const t = this.palette();
    const colors = { info: '#3B82F6', success: '#22C55E', warn: '#EAB308', error: '#EF4444' };
    const c = colors[level] || t.accent;
    return `<div class="nx-alert nx-alert-${esc(level)}" role="alert" style="background:${t.surface};border:1px solid ${t.border};border-left:4px solid ${c};border-radius:8px;padding:12px 14px;color:${t.text};">${esc(message)}</div>`;
  },

  table(headers = [], rows = []) {
    const t = this.palette();
    const ths = headers.map((h) => `<th style="text-align:left;padding:10px;border-bottom:1px solid ${t.border};color:${t.muted};">${esc(h)}</th>`).join('');
    const trs = rows.map((r) => `<tr>${r.map((c) => `<td style="padding:10px;border-bottom:1px solid ${t.border};color:${t.text};">${esc(c)}</td>`).join('')}</tr>`).join('');
    return `<table class="nx-table" style="width:100%;border-collapse:collapse;"><thead><tr>${ths}</tr></thead><tbody>${trs}</tbody></table>`;
  },

  modal(title, body, open = true) {
    const t = this.palette();
    return `<div class="nx-modal" role="dialog" aria-modal="true" style="display:${open ? 'flex' : 'none'};background:rgba(0,0,0,0.6);"><div style="background:${t.surface};border:1px solid ${t.border};border-radius:12px;padding:20px;"><h3>${esc(title)}</h3><div>${body}</div></div></div>`;
  },

  drawer(title, body, side = 'right') {
    return `<aside class="nx-drawer nx-drawer-${esc(side)}" aria-label="${esc(title)}"><h3>${esc(title)}</h3><div>${body}</div></aside>`;
  },

  tabs(items = [], activeIndex = 0) {
    return `<div class="nx-tabs" role="tablist">${items.map((it, i) => `<button role="tab" aria-selected="${i === activeIndex}">${esc(it)}</button>`).join('')}</div>`;
  },

  accordion(title, content, open = false) {
    return `<details class="nx-accordion"${open ? ' open' : ''}><summary>${esc(title)}</summary><div>${content}</div></details>`;
  },

  toast(message, level = 'info') {
    return `<div class="nx-toast nx-toast-${esc(level)}" role="status">${esc(message)}</div>`;
  },

  tooltip(label, tip) {
    return `<span class="nx-tooltip" title="${esc(tip)}" aria-label="${esc(tip)}">${esc(label)}</span>`;
  },

  avatar(name, size = 36) {
    const initials = esc(String(name).split(/\s+/).map((w) => w[0] || '').join('').slice(0, 2).toUpperCase());
    return `<span class="nx-avatar" style="width:${size}px;height:${size}px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;">${initials}</span>`;
  },

  spinner(size = 24) {
    return `<span class="nx-spinner" role="progressbar" style="width:${size}px;height:${size}px;display:inline-block;border-radius:50%;"></span>`;
  },

  skeleton(width = '100%', height = '16px') {
    return `<div class="nx-skeleton" style="width:${esc(width)};height:${esc(height)};border-radius:6px;"></div>`;
  },

  progress(percent = 0) {
    const pct = Math.min(100, Math.max(0, Number(percent) || 0));
    return `<div class="nx-progress" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100"><div style="width:${pct}%;"></div></div>`;
  },

  breadcrumb(items = []) {
    return `<nav class="nx-breadcrumb" aria-label="Breadcrumb">${items.map((it) => `<span>${esc(it)}</span>`).join(' / ')}</nav>`;
  },

  pagination(page = 1, totalPages = 1) {
    return `<nav class="nx-pagination" aria-label="Pagination"><span>Page ${Number(page)} of ${Number(totalPages)}</span></nav>`;
  },

  select(name, options = []) {
    const opts = options.map((o) => `<option value="${esc(o)}">${esc(o)}</option>`).join('');
    return `<select class="nx-select" name="${esc(name)}">${opts}</select>`;
  },

  checkbox(name, label, checked = false) {
    return `<label class="nx-checkbox"><input type="checkbox" name="${esc(name)}"${checked ? ' checked' : ''} /> ${esc(label)}</label>`;
  },

  switchToggle(name, label, checked = false) {
    return `<label class="nx-switch"><input type="checkbox" role="switch" name="${esc(name)}"${checked ? ' checked' : ''} /> ${esc(label)}</label>`;
  },

  textarea(name, placeholder = '', rows = 4) {
    return `<textarea class="nx-textarea" name="${esc(name)}" rows="${Number(rows)}" placeholder="${esc(placeholder)}"></textarea>`;
  },

  codeBlock(code, lang = 'js') {
    return `<pre class="nx-code" data-lang="${esc(lang)}"><code>${esc(code)}</code></pre>`;
  },

  statCard(label, value, delta = '') {
    return `<div class="nx-stat"><div class="nx-stat-lbl">${esc(label)}</div><div class="nx-stat-val">${esc(value)}</div>${delta ? `<span>${esc(delta)}</span>` : ''}</div>`;
  },

  emptyState(title, description) {
    return `<div class="nx-empty"><h3>${esc(title)}</h3><p>${esc(description)}</p></div>`;
  },

  navbar(brand, links = []) {
    const nav = links.map((l) => `<a href="${esc(l.href || '#')}">${esc(l.label || '')}</a>`).join('');
    return `<header class="nx-navbar"><strong>${esc(brand)}</strong><nav>${nav}</nav></header>`;
  },

  footer(text) {
    return `<footer class="nx-footer">${esc(text)}</footer>`;
  },

  grid(columns = 3, childrenHtml = '') {
    return `<div class="nx-grid" style="display:grid;grid-template-columns:repeat(${Number(columns)},1fr);gap:16px;">${childrenHtml}</div>`;
  },
};
