#!/usr/bin/env node
/*
 * Question-bank validator.
 *   node tools/validate.js
 * Loads the data files exactly as the browser does and checks every question
 * for schema errors. Exits with code 1 on any error (used by CI).
 */
'use strict';

const fs = require('fs');
const path = require('path');
const vm = require('vm');

const root = path.resolve(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const scripts = [...html.matchAll(/<script src="([^"]+)"><\/script>/g)]
  .map((m) => m[1])
  .filter((src) => src.includes('/data/') || src.endsWith('pmm.js'));

const context = { window: {}, console };
context.window = context;
vm.createContext(context);

const errors = [];
const warnings = [];

for (const src of scripts) {
  const file = path.join(root, src);
  if (!fs.existsSync(file)) { errors.push(`Missing file referenced in index.html: ${src}`); continue; }
  try {
    vm.runInContext(fs.readFileSync(file, 'utf8'), context, { filename: src });
  } catch (e) {
    errors.push(`${src}: ${e.message}`);
  }
}

const PMM = context.PMM;
if (!PMM) { console.error('PMM namespace not created'); process.exit(1); }

const chapterIds = new Set(PMM.chapters.map((c) => c.id));
const seen = new Set();
const EXAMS = new Set(['USMLE', 'PG', 'Both']);
const perChapter = {};
const letterDist = {};
const typeDist = {};

PMM.questions.forEach((q) => {
  const where = q.id;
  if (seen.has(q.id)) errors.push(`${where}: duplicate id`);
  seen.add(q.id);
  if (!chapterIds.has(q.ch)) errors.push(`${where}: unknown chapter ${q.ch}`);
  if (!EXAMS.has(q.exam)) errors.push(`${where}: exam must be USMLE, PG or Both`);
  if (!q.stem || q.stem.length < 20) errors.push(`${where}: stem missing/too short`);
  if (!Array.isArray(q.opts) || q.opts.length < 4 || q.opts.length > 6) errors.push(`${where}: needs 4–6 options`);
  if (!Number.isInteger(q.ans) || q.ans < 0 || q.ans >= (q.opts || []).length) errors.push(`${where}: answer index out of range`);
  if (new Set(q.opts).size !== q.opts.length) errors.push(`${where}: duplicate options`);
  if (!q.exp || q.exp.length < 60) errors.push(`${where}: explanation missing/too short`);
  if (!q.app) warnings.push(`${where}: no "how to approach" text`);
  if (!Array.isArray(q.hy) || q.hy.length < 2) warnings.push(`${where}: fewer than 2 high-yield points`);
  if (!PMM.qtypes.some((t) => t.id === q.type)) errors.push(`${where}: unknown type ${q.type}`);
  const all = [q.stem, q.exp, q.app, q.obj || '', q.ref || '', ...(q.opts || []), ...(q.hy || [])].join(' ');
  if (/<script|javascript:|on\w+=/i.test(all)) errors.push(`${where}: unsafe markup`);
  if (/\b[Oo]ption [A-F]\b/.test(all)) errors.push(`${where}: refers to an option by letter (order is shuffled)`);
  perChapter[q.ch] = (perChapter[q.ch] || 0) + 1;
  typeDist[q.type] = (typeDist[q.type] || 0) + 1;
  const L = 'ABCDEF'[q.ans];
  letterDist[L] = (letterDist[L] || 0) + 1;
});

PMM.chapters.forEach((c) => { if (!perChapter[c.id]) warnings.push(`Chapter ${c.id} (${c.title}) has no questions`); });

const byExam = PMM.questions.reduce((a, q) => ((a[q.exam] = (a[q.exam] || 0) + 1), a), {});
console.log(`Questions: ${PMM.questions.length} across ${Object.keys(perChapter).length}/${PMM.chapters.length} chapters`);
console.log('Per chapter:', PMM.chapters.map((c) => `${c.id}:${perChapter[c.id] || 0}`).join('  '));
console.log('By style:', JSON.stringify(byExam));
console.log('By type:', JSON.stringify(typeDist));
console.log('Correct-answer letters:', JSON.stringify(letterDist));
warnings.forEach((w) => console.warn('WARN  ' + w));
errors.forEach((e) => console.error('ERROR ' + e));
if (errors.length) { console.error(`\n${errors.length} error(s)`); process.exit(1); }
console.log('\nQuestion bank OK');
