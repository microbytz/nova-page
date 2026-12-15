// Screenshot-capture entry — dev-only page (not in the rollup build inputs).
// Boots the engine like the real app and exposes handles on window so the
// Playwright script can stage states before shooting.
import { mountNova } from 'nova3d-engine';

// Skip first-run onboarding so captures go straight to the viewport.
localStorage.setItem('nova3d.onboarded', '1');
// Headless SwiftShader boots slower than the 8s diag watchdog — pre-mark
// booted so the diagnostics panel never auto-opens over the UI.
window.__novaBooted = true;

window.__novaReady = mountNova(document.getElementById('app'))
  .then((handles) => {
    window.__nova = handles;
    return handles;
  })
  .catch((err) => {
    window.__novaError = String(err?.stack || err);
    console.error('capture mount failed:', err);
  });
