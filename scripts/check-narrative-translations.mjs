#!/usr/bin/env node

import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';

const readJson = (file) => JSON.parse(readFileSync(file, 'utf8'));
const allArtifacts = readJson('catalog/artifacts.json').artifacts;
const allPacks = [...readJson('catalog/packs.json').packs].sort((left, right) => left.slug.localeCompare(right.slug));
const problems = [];

for (const locale of ['it', 'nl']) {
  const artifacts = allArtifacts;
  const source = artifacts.map(({ slug, summary, description, execution, refuses }) =>
    [slug, summary, description, execution.entrypoints.map(({ purpose }) => purpose), refuses]);
  source.sort(([left], [right]) => left.localeCompare(right));
  const sourceHash = createHash('sha256').update(JSON.stringify(source)).digest('hex');
  const known = new Set(artifacts.map(({ slug }) => slug));
  const bundle = readJson(`catalog/narratives.${locale}.json`);
  if (bundle.sourceHash !== sourceHash) problems.push(`${locale}: source narratives changed`);
  for (const artifact of artifacts) {
    const translated = bundle.narratives[artifact.slug];
    const purposes = artifact.execution.entrypoints.map(({ purpose }) => purpose);
    if (!translated?.summary?.trim() || !translated?.description?.trim()
      || translated.purposes?.length !== purposes.length || translated.refuses?.length !== artifact.refuses.length) {
      problems.push(`${locale}: incomplete narrative for ${artifact.slug}`);
      continue;
    }
    for (const [english, localized] of [
      [artifact.summary, translated.summary], [artifact.description, translated.description],
      ...purposes.map((value, index) => [value, translated.purposes[index]]),
      ...artifact.refuses.map((value, index) => [value, translated.refuses[index]])
    ]) {
      if (!localized?.trim() || localized === english) problems.push(`${locale}: untranslated narrative for ${artifact.slug}`);
    }
  }
  for (const slug of Object.keys(bundle.narratives)) if (!known.has(slug)) problems.push(`${locale}: unknown artifact ${slug}`);

  // Packs carry their own hash so the artifact hash, which downstream readers recompute, stays stable.
  const packSource = allPacks.map(({ slug, summary, description, workflow = [] }) =>
    [slug, summary, description, workflow.flatMap(({ signal }) => signal ? [signal] : [])]);
  if (bundle.packSourceHash !== createHash('sha256').update(JSON.stringify(packSource)).digest('hex')) problems.push(`${locale}: source pack narratives changed`);
  for (const [slug, summary, description, signals] of packSource) {
    const translated = bundle.packs?.[slug];
    if (!Array.isArray(translated?.signals) || translated.signals.length !== signals.length) { problems.push(`${locale}: incomplete narrative for pack ${slug}`); continue; }
    for (const [english, localized] of [[summary, translated.summary], [description, translated.description], ...signals.map((value, index) => [value, translated.signals[index]])]) {
      if (!localized?.trim() || localized === english) problems.push(`${locale}: untranslated narrative for pack ${slug}`);
    }
  }
  for (const slug of Object.keys(bundle.packs || {})) if (!allPacks.some((pack) => pack.slug === slug)) problems.push(`${locale}: unknown pack ${slug}`);
}

if (problems.length) {
  for (const problem of problems) process.stderr.write(`${problem}\n`);
  process.exit(1);
}
process.stdout.write(`${allArtifacts.length} artifact and ${allPacks.length} pack narratives translated in it and nl\n`);
