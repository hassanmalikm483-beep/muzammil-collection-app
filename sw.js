/**
 * Copyright 2018 Google Inc. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *     http://www.apache.org/licenses/LICENSE-2.0
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */

// If the loader is already loaded, just stop.
if (!self.define) {
  let registry = {};

  // Used for `eval` and `importScripts` where we can't get script URL by other means.
  // In both cases, it's safe to use a global var because those functions are synchronous.
  let nextDefineUri;

  const singleRequire = (uri, parentUri) => {
    uri = new URL(uri + ".js", parentUri).href;
    return registry[uri] || (
      
        new Promise(resolve => {
          if ("document" in self) {
            const script = document.createElement("script");
            script.src = uri;
            script.onload = resolve;
            document.head.appendChild(script);
          } else {
            nextDefineUri = uri;
            importScripts(uri);
            resolve();
          }
        })
      
      .then(() => {
        let promise = registry[uri];
        if (!promise) {
          throw new Error(`Module ${uri} didn’t register its module`);
        }
        return promise;
      })
    );
  };

  self.define = (depsNames, factory) => {
    const uri = nextDefineUri || ("document" in self ? document.currentScript.src : "") || location.href;
    if (registry[uri]) {
      // Module is already loading or loaded.
      return;
    }
    let exports = {};
    const require = depUri => singleRequire(depUri, uri);
    const specialDeps = {
      module: { uri },
      exports,
      require
    };
    registry[uri] = Promise.all(depsNames.map(
      depName => specialDeps[depName] || require(depName)
    )).then(deps => {
      factory(...deps);
      return exports;
    });
  };
}
define(['./workbox-43e44e5a'], (function (workbox) { 'use strict';

  self.skipWaiting();
  workbox.clientsClaim();
  /**
   * The precacheAndRoute() method efficiently caches and responds to
   * requests for URLs in the manifest.
   * See https://goo.gl/S9QRab
   */
  workbox.precacheAndRoute([{
    "url": "pwa-192x192.png",
    "revision": "d6883a7a38107630145ae688afdebdb1"
  }, {
    "url": "offline.html",
    "revision": "08008e71839afa126b972a8c165c1f87"
  }, {
    "url": "logo-192.webp",
    "revision": "cede43f85561faa85b0da922cc27c5b9"
  }, {
    "url": "index.html",
    "revision": "f986d662a155f46975b80da37be5effd"
  }, {
    "url": "icon.svg",
    "revision": "0f2e408c12b6c785fa6df11855613dce"
  }, {
    "url": "firebase-messaging-sw.js",
    "revision": "76b935a48aa2a2e6d789b2e3aef4c6f5"
  }, {
    "url": "favicon.ico",
    "revision": "defff84a594da7d1459bfb5a3f2b17d0"
  }, {
    "url": "apple-touch-icon.png",
    "revision": "f0f20ea07631f077d0324b38f5f0ca8c"
  }, {
    "url": "icons/maskable-512x512.png",
    "revision": "eeb40dd3a555a3dace6956cd6f7c6019"
  }, {
    "url": "icons/maskable-192x192.png",
    "revision": "37b952623655322d2c96b6ed83292357"
  }, {
    "url": "icons/icon-96x96.png",
    "revision": "b13db0b02d2620178ef15d25019e370f"
  }, {
    "url": "icons/icon-72x72.png",
    "revision": "68fbde2e9a208d09ca1690c236e098bd"
  }, {
    "url": "icons/icon-512x512.png",
    "revision": "01636f15e4b5dda4f23105baa86ce59e"
  }, {
    "url": "icons/icon-384x384.png",
    "revision": "249e305768f6d78e5fe765ffd293145c"
  }, {
    "url": "icons/icon-192x192.png",
    "revision": "d6883a7a38107630145ae688afdebdb1"
  }, {
    "url": "icons/icon-152x152.png",
    "revision": "92eb2c10fc2d437499c1cd2f8855b9e6"
  }, {
    "url": "icons/icon-144x144.png",
    "revision": "4feed3c199c8d58d4ad359ff3be7ab2f"
  }, {
    "url": "icons/icon-128x128.png",
    "revision": "db2a35d1facb01c26705c35b12178302"
  }, {
    "url": "assets/purify.es-B_dfWLHp.js",
    "revision": null
  }, {
    "url": "assets/index.es-D94fHur1.js",
    "revision": null
  }, {
    "url": "assets/index-wNq9UXho.js",
    "revision": null
  }, {
    "url": "assets/index-BO8WlBxW.css",
    "revision": null
  }, {
    "url": "assets/html2canvas-Cpj353rd.js",
    "revision": null
  }, {
    "url": "logo-192.webp",
    "revision": "cede43f85561faa85b0da922cc27c5b9"
  }, {
    "url": ".well-known/assetlinks.json",
    "revision": "ffb9413a7d28caef48cbf2591a569814"
  }, {
    "url": "icons/icon-128x128.png",
    "revision": "db2a35d1facb01c26705c35b12178302"
  }, {
    "url": "icons/icon-144x144.png",
    "revision": "4feed3c199c8d58d4ad359ff3be7ab2f"
  }, {
    "url": "icons/icon-152x152.png",
    "revision": "92eb2c10fc2d437499c1cd2f8855b9e6"
  }, {
    "url": "icons/icon-192x192.png",
    "revision": "d6883a7a38107630145ae688afdebdb1"
  }, {
    "url": "icons/icon-384x384.png",
    "revision": "249e305768f6d78e5fe765ffd293145c"
  }, {
    "url": "icons/icon-512x512.png",
    "revision": "01636f15e4b5dda4f23105baa86ce59e"
  }, {
    "url": "icons/icon-72x72.png",
    "revision": "68fbde2e9a208d09ca1690c236e098bd"
  }, {
    "url": "icons/icon-96x96.png",
    "revision": "b13db0b02d2620178ef15d25019e370f"
  }, {
    "url": "icons/maskable-192x192.png",
    "revision": "37b952623655322d2c96b6ed83292357"
  }, {
    "url": "icons/maskable-512x512.png",
    "revision": "eeb40dd3a555a3dace6956cd6f7c6019"
  }, {
    "url": "manifest.json",
    "revision": "cbd9e29d8fd443424ce29d56be63dcbd"
  }], {});
  workbox.cleanupOutdatedCaches();
  workbox.registerRoute(new workbox.NavigationRoute(workbox.createHandlerBoundToURL("/index.html"), {
    denylist: [/^\/api\//, /^\/manifest\.json$/, /^\/manifest\.webmanifest$/, /^\/sw\.js$/, /^\/firebase-messaging-sw\.js$/, /^\/offline\.html$/, /^\/_redirects$/, /^\/_headers$/, /^\/\.well-known\//]
  }));
  workbox.registerRoute(/^\/api\/.*/i, new workbox.NetworkOnly(), 'GET');
  workbox.registerRoute(/^https:\/\/fonts\.googleapis\.com\/.*/i, new workbox.CacheFirst({
    "cacheName": "mc-google-fonts-css-v1",
    plugins: [new workbox.ExpirationPlugin({
      maxEntries: 10,
      maxAgeSeconds: 31536000
    }), new workbox.CacheableResponsePlugin({
      statuses: [0, 200]
    })]
  }), 'GET');
  workbox.registerRoute(/^https:\/\/fonts\.gstatic\.com\/.*/i, new workbox.CacheFirst({
    "cacheName": "mc-google-fonts-files-v1",
    plugins: [new workbox.ExpirationPlugin({
      maxEntries: 10,
      maxAgeSeconds: 31536000
    }), new workbox.CacheableResponsePlugin({
      statuses: [0, 200]
    })]
  }), 'GET');

}));
