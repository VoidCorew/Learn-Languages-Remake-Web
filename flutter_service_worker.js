'use strict';
const MANIFEST = 'flutter-app-manifest';
const TEMP = 'flutter-temp-cache';
const CACHE_NAME = 'flutter-app-cache';

const RESOURCES = {"index.html": "b9d6aadafc3772708e4712266df76d8a",
"/": "b9d6aadafc3772708e4712266df76d8a",
"version.json": "e45ee00f0f875ae6eb99757d6c29eb06",
"icons/Icon-192.png": "ac9a721a12bbc803b44f645561ecb1e1",
"icons/Icon-maskable-512.png": "301a7604d45b3e739efc881eb04896ea",
"icons/Icon-512.png": "96e752610906ba2a93c65f8abe1645f1",
"icons/Icon-maskable-192.png": "c457ef57daa1d16f64b27b786ec2ea3c",
"assets/AssetManifest.json": "749420fd02fb5f840846a5d166f2cb24",
"assets/packages/cupertino_icons/assets/CupertinoIcons.ttf": "33b7d9392238c04c131b6ce224e13711",
"assets/packages/fluentui_system_icons/fonts/FluentSystemIcons-Filled.ttf": "96fc0d384dd4ffa2b4f31de1b03bc1dc",
"assets/packages/fluentui_system_icons/fonts/FluentSystemIcons-Regular.ttf": "3fb49fcc0fd2e66ca5f04aa148dcd125",
"assets/assets/data/japanese/n5/thank_you.png": "a870e15866d9a77832b1a3a0c8695d9d",
"assets/assets/icons/app_icon.png": "df070ead2b73250d56c9b88ceb4b76c8",
"assets/assets/sounds/japanese/n5/arigatou.mp3": "a4b5086579e6aab4eb393aab52ba4b81",
"assets/assets/placeholders/image_placeholder.png": "a7a301f08db72dd1cb473e0b7441e208",
"assets/assets/placeholders/placeholder.png": "ebd531ebf965d2ee04385ef870225ce2",
"assets/assets/fonts/Nunito-Regular.ttf": "78fa1a608ece83db66b4b1b7c20b969b",
"assets/assets/images/flags/antarctica.png": "a165a396ac0c34145c2e71f8e99f42c5",
"assets/assets/images/flags/france.png": "f49dcee50b47ff3e52194121dcc6fb84",
"assets/assets/images/flags/germany.png": "a23cd5d9d594d312f26faa3a81ca3880",
"assets/assets/images/flags/china.png": "85ad3bf38d500402248fb14cc16a4b42",
"assets/assets/images/flags/korea.png": "e1d91b1eab9cf3cd4a620b57fd560893",
"assets/assets/images/flags/vietnam.png": "8812b74a4dbf57ed48f079c6b5dcd200",
"assets/assets/images/flags/japan.png": "300746740573aae311d0f7cdab3ec9fd",
"assets/assets/images/levels/4.png": "b626a69b53126eb89d7f0e511dd7e61a",
"assets/assets/images/levels/2.png": "fb5576f3865f899f5d1caffca9cb4c68",
"assets/assets/images/levels/3.png": "a158b637605b9628448a7a0d6c2eb8aa",
"assets/assets/images/levels/6.png": "d56037e9918d51c4a8c0fa1e6cd38178",
"assets/assets/images/levels/1.png": "b5ea30a5772f2bee6c1cf2fb2c26b708",
"assets/assets/images/levels/5.png": "e69129896f30f115b1aeab183644d16d",
"assets/assets/images/topics/verbs.png": "cd8ef5b58d9d9d6c420cb6ed69794910",
"assets/assets/images/topics/vegetables.png": "484e124f4d4df9dcf98bce4f532fa59c",
"assets/assets/images/topics/basic_phrases.png": "cdb0f7a88bd10b5af07ecbd68104fea7",
"assets/assets/images/topics/nouns.png": "436d5fe870ab802f871e6136939151f4",
"assets/assets/images/topics/numbers.png": "78baaffdff10f697affef7499fe7771b",
"assets/assets/images/topics/fruits.png": "709cbcba910ae93386cc9e9f1234dc7b",
"assets/AssetManifest.bin.json": "960a2e90f5e09eebdb34c5bb33d8f833",
"assets/FontManifest.json": "247904ee97aaab2ccad859bf730a5bf7",
"assets/NOTICES": "242730726c06d419091c0d0cdb7223f6",
"assets/fonts/MaterialIcons-Regular.otf": "d7ad8c18b4ed3a33e46892aafdf9d590",
"assets/shaders/ink_sparkle.frag": "ecc85a2e95f5e9f53123dcaf8cb9b6ce",
"assets/AssetManifest.bin": "0f4d242c276b5ea43ea7b976003d42c5",
"flutter_bootstrap.js": "4d80efec8a34baf6c54c3af18c423088",
"favicon.png": "5dcef449791fa27946b3d35ad8803796",
"main.dart.js": "8460da5cf5a30f03d1d311359fd267eb",
"manifest.json": "9473053a3b575f92d78ab0fb47c76a5e",
"canvaskit/skwasm.js": "ea559890a088fe28b4ddf70e17e60052",
"canvaskit/canvaskit.js": "728b2d477d9b8c14593d4f9b82b484f3",
"canvaskit/canvaskit.js.symbols": "bdcd3835edf8586b6d6edfce8749fb77",
"canvaskit/canvaskit.wasm": "7a3f4ae7d65fc1de6a6e7ddd3224bc93",
"canvaskit/skwasm.js.symbols": "e72c79950c8a8483d826a7f0560573a1",
"canvaskit/skwasm.wasm": "39dd80367a4e71582d234948adc521c0",
"canvaskit/chromium/canvaskit.js": "8191e843020c832c9cf8852a4b909d4c",
"canvaskit/chromium/canvaskit.js.symbols": "b61b5f4673c9698029fa0a746a9ad581",
"canvaskit/chromium/canvaskit.wasm": "f504de372e31c8031018a9ec0a9ef5f0",
"flutter.js": "83d881c1dbb6d6bcd6b42e274605b69c"};
// The application shell files that are downloaded before a service worker can
// start.
const CORE = ["main.dart.js",
"index.html",
"flutter_bootstrap.js",
"assets/AssetManifest.bin.json",
"assets/FontManifest.json"];

// During install, the TEMP cache is populated with the application shell files.
self.addEventListener("install", (event) => {
  self.skipWaiting();
  return event.waitUntil(
    caches.open(TEMP).then((cache) => {
      return cache.addAll(
        CORE.map((value) => new Request(value, {'cache': 'reload'})));
    })
  );
});
// During activate, the cache is populated with the temp files downloaded in
// install. If this service worker is upgrading from one with a saved
// MANIFEST, then use this to retain unchanged resource files.
self.addEventListener("activate", function(event) {
  return event.waitUntil(async function() {
    try {
      var contentCache = await caches.open(CACHE_NAME);
      var tempCache = await caches.open(TEMP);
      var manifestCache = await caches.open(MANIFEST);
      var manifest = await manifestCache.match('manifest');
      // When there is no prior manifest, clear the entire cache.
      if (!manifest) {
        await caches.delete(CACHE_NAME);
        contentCache = await caches.open(CACHE_NAME);
        for (var request of await tempCache.keys()) {
          var response = await tempCache.match(request);
          await contentCache.put(request, response);
        }
        await caches.delete(TEMP);
        // Save the manifest to make future upgrades efficient.
        await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
        // Claim client to enable caching on first launch
        self.clients.claim();
        return;
      }
      var oldManifest = await manifest.json();
      var origin = self.location.origin;
      for (var request of await contentCache.keys()) {
        var key = request.url.substring(origin.length + 1);
        if (key == "") {
          key = "/";
        }
        // If a resource from the old manifest is not in the new cache, or if
        // the MD5 sum has changed, delete it. Otherwise the resource is left
        // in the cache and can be reused by the new service worker.
        if (!RESOURCES[key] || RESOURCES[key] != oldManifest[key]) {
          await contentCache.delete(request);
        }
      }
      // Populate the cache with the app shell TEMP files, potentially overwriting
      // cache files preserved above.
      for (var request of await tempCache.keys()) {
        var response = await tempCache.match(request);
        await contentCache.put(request, response);
      }
      await caches.delete(TEMP);
      // Save the manifest to make future upgrades efficient.
      await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
      // Claim client to enable caching on first launch
      self.clients.claim();
      return;
    } catch (err) {
      // On an unhandled exception the state of the cache cannot be guaranteed.
      console.error('Failed to upgrade service worker: ' + err);
      await caches.delete(CACHE_NAME);
      await caches.delete(TEMP);
      await caches.delete(MANIFEST);
    }
  }());
});
// The fetch handler redirects requests for RESOURCE files to the service
// worker cache.
self.addEventListener("fetch", (event) => {
  if (event.request.method !== 'GET') {
    return;
  }
  var origin = self.location.origin;
  var key = event.request.url.substring(origin.length + 1);
  // Redirect URLs to the index.html
  if (key.indexOf('?v=') != -1) {
    key = key.split('?v=')[0];
  }
  if (event.request.url == origin || event.request.url.startsWith(origin + '/#') || key == '') {
    key = '/';
  }
  // If the URL is not the RESOURCE list then return to signal that the
  // browser should take over.
  if (!RESOURCES[key]) {
    return;
  }
  // If the URL is the index.html, perform an online-first request.
  if (key == '/') {
    return onlineFirst(event);
  }
  event.respondWith(caches.open(CACHE_NAME)
    .then((cache) =>  {
      return cache.match(event.request).then((response) => {
        // Either respond with the cached resource, or perform a fetch and
        // lazily populate the cache only if the resource was successfully fetched.
        return response || fetch(event.request).then((response) => {
          if (response && Boolean(response.ok)) {
            cache.put(event.request, response.clone());
          }
          return response;
        });
      })
    })
  );
});
self.addEventListener('message', (event) => {
  // SkipWaiting can be used to immediately activate a waiting service worker.
  // This will also require a page refresh triggered by the main worker.
  if (event.data === 'skipWaiting') {
    self.skipWaiting();
    return;
  }
  if (event.data === 'downloadOffline') {
    downloadOffline();
    return;
  }
});
// Download offline will check the RESOURCES for all files not in the cache
// and populate them.
async function downloadOffline() {
  var resources = [];
  var contentCache = await caches.open(CACHE_NAME);
  var currentContent = {};
  for (var request of await contentCache.keys()) {
    var key = request.url.substring(origin.length + 1);
    if (key == "") {
      key = "/";
    }
    currentContent[key] = true;
  }
  for (var resourceKey of Object.keys(RESOURCES)) {
    if (!currentContent[resourceKey]) {
      resources.push(resourceKey);
    }
  }
  return contentCache.addAll(resources);
}
// Attempt to download the resource online before falling back to
// the offline cache.
function onlineFirst(event) {
  return event.respondWith(
    fetch(event.request).then((response) => {
      return caches.open(CACHE_NAME).then((cache) => {
        cache.put(event.request, response.clone());
        return response;
      });
    }).catch((error) => {
      return caches.open(CACHE_NAME).then((cache) => {
        return cache.match(event.request).then((response) => {
          if (response != null) {
            return response;
          }
          throw error;
        });
      });
    })
  );
}
