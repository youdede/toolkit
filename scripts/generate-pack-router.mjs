#!/usr/bin/env node
// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Youdede

// Writes the workflows the run-pack skill routes by, from packs/*/pack.json. The skill installs
// with every pack and must never disagree with the pack definitions, so its reference is generated,
// never edited, and --check fails the build when it is stale.

import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { ROOT, ROUTER_ID, loadArtifacts, loadPacks } from './lib/catalog.mjs';

const OUTPUT = path.join(ROOT, 'artifacts', 'skills', 'development', 'agent-tooling', 'run-pack', 'references', 'packs.md');

export function renderPackRouterReference(root = ROOT) {
  const kinds = new Map(loadArtifacts(root).map(({ manifest }) => [manifest.id, manifest]));
  const label = (id) => `${kinds.get(id)?.kind ?? id.split('/')[0]} \`${kinds.get(id)?.slug ?? id.split('/').pop()}\` (\`${id}\`)`;
  const lines = [
    '# Pack workflows',
    '',
    'Generated from the pack definitions. Do not edit.',
    '',
    'Each pack lists its entry and its steps in order. A step marked "only if" runs only when its condition holds. Members under "Always on" act by themselves and are never invoked.'
  ];
  for (const { manifest: pack } of [...loadPacks(root)].sort((a, b) => a.manifest.slug.localeCompare(b.manifest.slug))) {
    const inWorkflow = new Set((pack.workflow ?? []).map((step) => step.member));
    lines.push('', `## ${pack.name} (\`${pack.slug}\`)`, '', pack.summary, '');
    if (pack.entry) lines.push(`Entry: ${label(pack.entry)}`, '');
    for (const [index, step] of (pack.workflow ?? []).entries()) {
      lines.push(`${index + 1}. ${step.phase}: ${label(step.member)}${step.signal ? `, only if ${step.signal}` : ''}`);
    }
    const rest = pack.members.filter(({ artifactId }) => artifactId !== ROUTER_ID && !inWorkflow.has(artifactId));
    const always = rest.filter(({ artifactId }) => kinds.get(artifactId)?.kind === 'hook');
    const other = rest.filter(({ artifactId }) => kinds.get(artifactId)?.kind !== 'hook');
    if (always.length) lines.push('', 'Always on:', ...always.map(({ artifactId }) => `- ${label(artifactId)}`));
    if (other.length) lines.push('', 'Also installed:', ...other.map(({ artifactId }) => `- ${label(artifactId)}`));
  }
  return `${lines.join('\n')}\n`;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const expected = renderPackRouterReference();
  if (process.argv.includes('--check')) {
    let current = '';
    try { current = readFileSync(OUTPUT, 'utf8'); } catch {}
    if (current !== expected) {
      console.error(`${path.relative(ROOT, OUTPUT)} is stale; run npm run pack-router`);
      process.exit(1);
    }
  } else {
    writeFileSync(OUTPUT, expected);
  }
}
