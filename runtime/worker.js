import variant from "@jitl/quickjs-singlefile-browser-release-sync";
import { newQuickJSWASMModuleFromVariant } from "quickjs-emscripten-core";

// Guest code only runs inside QuickJS. Its only inputs and outputs are JSON strings.
self.onmessage = async ({data}) => {
  try {
    const engine = await newQuickJSWASMModuleFromVariant(variant);
    const vm = engine.newContext();
    try {
      vm.runtime.setMemoryLimit(8 * 1024 * 1024);
      vm.runtime.setMaxStackSize(256 * 1024);
      const end = performance.now() + 150;
      vm.runtime.setInterruptHandler(() => performance.now() > end);
      const code = '"use strict";JSON.stringify((' + data.source + '\n)(' + data.payload + '))';
      const output = vm.evalCode(code,"plugin.js");
      if (output.error) {
        output.error.dispose();
        throw Error();
      }
      try {
        if (vm.typeof(output.value) !== "string") throw Error();
        const value=vm.getString(output.value);
        if (value.length>32768) throw Error();
        self.postMessage(value);
      } finally {output.value.dispose()}
    } finally {vm.dispose()}
  } catch { self.postMessage(null) }
};
