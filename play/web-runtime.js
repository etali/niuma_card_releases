// The engine and audio worklets must come from the same template. Both
// templates load the same game pack and the same IndexedDB saves.
async function loadGameRuntime(config, threadedSize) {
    if (!window.crossOriginIsolated && window.top === window && window.isSecureContext &&
        "serviceWorker" in navigator && !navigator.serviceWorker.controller) {
        const service = navigator.serviceWorker;
        try {
            await Promise.race([
                (async () => {
                    await service.register("./web-isolation.js");
                    await service.ready;
                    if (!service.controller) {
                        await new Promise(resolve => service.addEventListener("controllerchange", resolve, {once: true}));
                    }
                })(),
                new Promise(resolve => setTimeout(resolve, 2500)),
            ]);
            if (service.controller && !sessionStorage.getItem("niuma-isolation-reload")) {
                sessionStorage.setItem("niuma-isolation-reload", "1");
                location.reload();
                return await new Promise(() => {});
            }
        } catch (error) {
            console.info("Web isolation unavailable", error);
        }
    }
    const threaded = window.crossOriginIsolated && typeof SharedArrayBuffer === "function";
    if (threaded) {
        config.executable = "threaded";
        config.mainPack = "index.pck";
        delete config.fileSizes["index.wasm"];
        config.fileSizes["threaded.wasm"] = threadedSize;
    }
    await new Promise((resolve, reject) => {
        const script = document.createElement("script");
        script.src = config.executable + ".js";
        script.onload = resolve;
        script.onerror = () => {
            const progress = document.getElementById("status-progress");
            if (progress) progress.hidden = true;
            const notice = document.getElementById("loading-label") || document.getElementById("status-notice");
            if (notice) {
                notice.style.display = "block";
                notice.textContent = "游戏脚本加载失败，请刷新重试。";
            }
            reject(new Error("Failed to load " + script.src));
        };
        document.head.appendChild(script);
    });
    return threaded;
}
