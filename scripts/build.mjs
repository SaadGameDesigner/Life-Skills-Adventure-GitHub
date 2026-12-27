import { build } from 'esbuild';
import { execFileSync } from 'node:child_process';
import { readdirSync } from 'node:fs';

const guest = process.argv.includes('--guest');
await build({
  entryPoints: ['src/main.ts'],
  outfile: guest ? 'dist/guest/dist/bundle.js' : 'dist/bundle.js',
  define: { __GUEST_ONLY__: String(guest) },
  bundle: true,
  format: 'iife',
  platform: 'browser',
  target: 'es2020',
  alias: { phaser: './scripts/phaser-global.cjs' }
});

if (guest) {
  // Include only browser files and licenses, never the full XAMPP deployment.
  const assets = readdirSync('assets', { recursive: true })
    .filter(name => /\.(png|ttf|wav|mp3)$|[/\\]OFL\.txt$/i.test(name))
    .map(name => 'assets/' + name.replaceAll('\\', '/'));
  const zip = 'dist/guest/Life-Skills-Adventure-itch.zip';
  execFileSync(process.platform === 'win32' ? 'tar.exe' : 'bsdtar', [
    '-a', '-cf', zip, 'index.html', 'profile.css', 'LICENSES.txt',
    'vendor/phaser/phaser.min.js', 'vendor/phaser/LICENSE.md',
    'vendor/phaser/eventemitter3-LICENSE.txt', ...assets,
    '-C', 'dist/guest', 'dist/bundle.js'
  ], { stdio: 'inherit' });
  console.log('Guest build:', zip);
}
