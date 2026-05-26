(function() {
    if (window.ksRunnerInit) return;

    // This line gets patched up by the cloud
    var pxtConfig = {
    "relprefix": "/old/",
    "verprefix": "",
    "workerjs": "/old/worker.js",
    "monacoworkerjs": "/old/monacoworker.js",
    "gifworkerjs": "/old/gifjs/gif.worker.js",
    "serviceworkerjs": "/old/serviceworker.js",
    "typeScriptWorkerJs": "/old/tsworker.js",
    "pxtVersion": "12.3.10",
    "pxtRelId": "localDirRelId",
    "pxtCdnUrl": "/old/",
    "commitCdnUrl": "/old/",
    "blobCdnUrl": "/old/",
    "cdnUrl": "/old/",
    "targetVersion": "0.0.0",
    "targetRelId": "",
    "targetUrl": "",
    "targetId": "ev3",
    "simUrl": "/old/simulator.html",
    "simserviceworkerUrl": "/old/simulatorserviceworker.js",
    "simworkerconfigUrl": "/old/workerConfig.js",
    "partsUrl": "/old/siminstructions.html",
    "runUrl": "/old/run.html",
    "docsUrl": "/old/docs.html",
    "multiUrl": "/old/multi.html",
    "asseteditorUrl": "/old/asseteditor.html",
    "isStatic": true,
    "kioskUrl": "/old/kiosk.html",
    "teachertoolUrl": "/old/teachertool.html",
    "tutorialtoolUrl": "/old/tutorialtool.html",
    "skillmapUrl": "/old/skillmap.html",
    "multiplayerUrl": "/old/multiplayer.html",
    "authcodeUrl": "/old/authcode.html"
};

    var scripts = [
        "/old/highlight.js/highlight.pack.js",
        "/old/marked/marked.min.js",
    ]

    if (typeof jQuery == "undefined")
        scripts.unshift("/old/jquery.js")
    if (typeof jQuery == "undefined" || !jQuery.prototype.sidebar)
        scripts.push("/old/semantic.js")
    if (!window.pxtTargetBundle)
        scripts.push("/old/target.js");
    scripts.push("/old/pxtembed.js");

    var pxtCallbacks = []

    window.ksRunnerReady = function(f) {
        if (pxtCallbacks == null) f()
        else pxtCallbacks.push(f)
    }

    window.ksRunnerWhenLoaded = function() {
        pxt.docs.requireHighlightJs = function() { return hljs; }
        pxt.setupWebConfig(pxtConfig || window.pxtWebConfig)
        pxt.runner.setInitCallbacks(pxtCallbacks)
        pxtCallbacks.push(function() {
            pxtCallbacks = null
        })
        pxt.runner.init();
    }

    scripts.forEach(function(src) {
        var script = document.createElement('script');
        script.src = src;
        script.async = false;
        document.head.appendChild(script);
    })

} ())
