// Wires up the interactive examples on the Examples page. It doesn't register
// auro-toast: the page that loads it does (demo/examples.html imports
// index.min.js), so the docs site can load this with its own copy of the
// component. Call initExamples() after the examples are in the page.
// demo/api.js does the same and also registers the component; it stays until
// the old docs site, which imports it, is retired.
import { initBasicExample } from "../apiExamples/basic";
import { initCustomToastExample } from "../apiExamples/custom-toast";
import { initDisableAutoHideExample } from "../apiExamples/disable-auto-hide";
import { initDynamicToastsExample } from "../apiExamples/dynamic-toasts";
import { initMultipleToastsExample } from "../apiExamples/multiple-toasts";
import { initNoIconExample } from "../apiExamples/no-icon";
import { initStandaloneToastExample } from "../apiExamples/standalone-toast";
import { initTimeTilHideExample } from "../apiExamples/time-til-hide";
import { initTriggerExample } from "../apiExamples/trigger";
import { initVariantToastsExample } from "../apiExamples/variant";
import { initVisibleExample } from "../apiExamples/visible";

export function initExamples(initCount) {
  // biome-ignore lint/style/noParameterAssign: legacy code, don't want to refactor right now
  initCount = initCount || 0;

  try {
    initBasicExample();
    initDisableAutoHideExample();
    initNoIconExample();
    initTimeTilHideExample();
    initVariantToastsExample();
    initCustomToastExample();
    initVisibleExample();
    initMultipleToastsExample();
    initDynamicToastsExample();
    initStandaloneToastExample();
    initTriggerExample();
  } catch {
    if (initCount <= 20) {
      // setTimeout handles issue where content is sometimes loaded after the functions get called
      setTimeout(() => {
        initExamples(initCount + 1);
      }, 100);
    }
  }
}
