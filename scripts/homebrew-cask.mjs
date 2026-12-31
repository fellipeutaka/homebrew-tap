#!/usr/bin/env node
import { execFileSync } from 'node:child_process';
import { createReadStream } from 'node:fs';
import { createHash } from 'node:crypto';
import { basename, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { parseArgs } from 'node:util';

const { positionals, values } = parseArgs({
  allowPositionals: true,
  options: { local: { type: 'boolean' } },
});
const archive = resolve(positionals[0] ?? '.');
const filename = basename(archive);
const version = /^bocchi-(\d+\.\d+\.\d+)-macos-arm64\.zip$/.exec(filename)?.[1];
if (positionals.length !== 1 || !version) {
  throw new Error('Usage: node scripts/homebrew-cask.mjs [--local] path/to/bocchi-X.Y.Z-macos-arm64.zip');
}

const info = execFileSync('/usr/bin/unzip', ['-p', archive, 'Bocchi.app/Contents/Info.plist']);
const minimumMacOS = execFileSync('/usr/bin/plutil', ['-extract', 'LSMinimumSystemVersion', 'raw', '-'], { input: info, encoding: 'utf8' }).trim();
if (!/^27\.\d+\.\d+$/.test(minimumMacOS)) throw new Error(`Unsupported cask macOS minimum: ${minimumMacOS}`);
// The tap copies this generator as a standalone script and can rerun old releases.
const files = execFileSync('/usr/bin/unzip', ['-Z', '-1', archive], { encoding: 'utf8' }).split('\n');
const youtube = files.includes('Bocchi.app/Contents/Resources/runtime/homebrew-youtube');
const repository = 'https://github.com/fellipeutaka/homebrew-tap';
const url = values.local ? pathToFileURL(archive).href : `${repository}/releases/download/bocchi-v${version}/${filename}`;
const hash = createHash('sha256');
for await (const chunk of createReadStream(archive)) hash.update(chunk);

console.log(`cask "bocchi" do
  version "${version}"
  sha256 "${hash.digest('hex')}"

  url ${JSON.stringify(url).replaceAll('#{', '\\#{')}
  name "Bocchi"
  desc "Local audio and video transcription"
  homepage "${repository}"

  if OS.mac? && MacOS.full_version < "${minimumMacOS}"
    disable! date: "2026-12-30", because: "requires macOS ${minimumMacOS} or later"
  end

  depends_on arch: :arm64
  depends_on formula: "ffmpeg"${youtube ? '\n  depends_on formula: "yt-dlp"\n  depends_on formula: "deno"' : ''}
  depends_on macos: :golden_gate

  app "Bocchi.app"

  caveats <<~EOS
    Requires macOS ${minimumMacOS} or later.
    This preview is ad hoc signed and not notarized. If macOS blocks the first
    launch, see https://support.apple.com/102445 for the per-app approval steps.
  EOS
end`);
