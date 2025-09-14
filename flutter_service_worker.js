'use strict';
const MANIFEST = 'flutter-app-manifest';
const TEMP = 'flutter-temp-cache';
const CACHE_NAME = 'flutter-app-cache';

const RESOURCES = {"assets/AssetManifest.bin": "dfa20eff9357f5a8183cb5ea2627f958",
"assets/AssetManifest.bin.json": "9c56c9a730af0989f46ea241e8f1030e",
"assets/AssetManifest.json": "ad87bc787122a4fd73b12b35f50f5976",
"assets/assets/images/1.jpeg": "3c22c7044fde73e2c3facce8abcf2d13",
"assets/assets/images/10.png": "5d3bcdf51c53b2ac9aa7c1d1a4e8498b",
"assets/assets/images/11.png": "74d26c292879e2bb462f0f8191890284",
"assets/assets/images/2.jpeg": "ac3a830ae792ef54abe114f8598634bd",
"assets/assets/images/3.jpeg": "61c20033d3b6e81c01791fef54f30d80",
"assets/assets/images/4.jpeg": "b5311f3c9453115cafbe202129c0811e",
"assets/assets/images/5.jpeg": "4017c342bab46f086ecc2bf2e4d87838",
"assets/assets/images/6.jpeg": "8fd89a54c2515247b184794bc05be960",
"assets/assets/images/7.jpeg": "2b837678f0b87000de8496eb46b368eb",
"assets/assets/images/8.png": "fa430363dc3312fa3a5513ffb5ca946a",
"assets/assets/images/9.png": "6cb5667a9176c29d4d67473d3612c3f7",
"assets/assets/images/ChatGPT%2520Image%2520Sep%252011,%25202025,%252011_56_52%2520PM.png": "2fcad2e7bd270c3693036a21206abbe3",
"assets/assets/images/ChatGPT%2520Image%2520Sep%252013,%25202025,%252011_09_04%2520AM.png": "5ce70c16f7db8237b205a6a63f5a4b7e",
"assets/assets/images/h1.png": "c7bf6e7f8cbf536fb7a16ceca168ae0b",
"assets/assets/images/h2.png": "3dfe226d81f4cb067db71a9cf21e01ee",
"assets/assets/images/h3.png": "f2842a22414b73a1b09f14074931af00",
"assets/assets/images/home.png": "2fcad2e7bd270c3693036a21206abbe3",
"assets/assets/logo/l1-removebg-preview.png": "38275c3a920712b0f1274f090b2bfad6",
"assets/assets/logo/l1.png": "9bf481cbea1bd9c7160ae4d5b81d21a6",
"assets/assets/logo/stamp.jpg": "326f3bc04143b1a90397189902ae0f89",
"assets/assets/mushroom/mushroom_1.jpg": "911bfdb736a15a883b39d476b4277b37",
"assets/assets/mushroom/mushroom_2.jpg": "1a5a729e0a08348ace410421406dd862",
"assets/assets/mushroom/mushroom_3.jpg": "3ced306176a104581fc8ec7d3fb91ac7",
"assets/assets/mushroom/mushroom_4.jpg": "6fa27c317ea46e319339a9854b673895",
"assets/assets/mushroom/mushroom_5.jpg": "12f2d4fed68dda75066b9ced496318e2",
"assets/assets/mushroom/mushroom_6.jpg": "7805254c5f533ee0cc0e86415493814a",
"assets/FontManifest.json": "97c2528ecc2fbf4093965257fdba1854",
"assets/fonts/MaterialIcons-Regular.otf": "13c3e12d1b32e55e3c49e680c6fd26ff",
"assets/NOTICES": "560a8aa2a175ef8b5c7e18421b4877e0",
"assets/packages/cupertino_icons/assets/CupertinoIcons.ttf": "33b7d9392238c04c131b6ce224e13711",
"assets/packages/font_awesome_flutter/lib/fonts/Font%2520Awesome%25207%2520Brands-Regular-400.otf": "4d8fbaee00efb1b269657e46ed78e174",
"assets/packages/font_awesome_flutter/lib/fonts/Font%2520Awesome%25207%2520Free-Regular-400.otf": "df86a1976d76bd04cf3fcaf5add2dd0f",
"assets/packages/font_awesome_flutter/lib/fonts/Font%2520Awesome%25207%2520Free-Solid-900.otf": "e939cd2e1825bd79cc22193c1df67f32",
"assets/shaders/ink_sparkle.frag": "ecc85a2e95f5e9f53123dcaf8cb9b6ce",
"canvaskit/canvaskit.js": "140ccb7d34d0a55065fbd422b843add6",
"canvaskit/canvaskit.js.symbols": "58832fbed59e00d2190aa295c4d70360",
"canvaskit/canvaskit.wasm": "07b9f5853202304d3b0749d9306573cc",
"canvaskit/chromium/canvaskit.js": "5e27aae346eee469027c80af0751d53d",
"canvaskit/chromium/canvaskit.js.symbols": "193deaca1a1424049326d4a91ad1d88d",
"canvaskit/chromium/canvaskit.wasm": "24c77e750a7fa6d474198905249ff506",
"canvaskit/skwasm.js": "1ef3ea3a0fec4569e5d531da25f34095",
"canvaskit/skwasm.js.symbols": "0088242d10d7e7d6d2649d1fe1bda7c1",
"canvaskit/skwasm.wasm": "264db41426307cfc7fa44b95a7772109",
"canvaskit/skwasm_heavy.js": "413f5b2b2d9345f37de148e2544f584f",
"canvaskit/skwasm_heavy.js.symbols": "3c01ec03b5de6d62c34e17014d1decd3",
"canvaskit/skwasm_heavy.wasm": "8034ad26ba2485dab2fd49bdd786837b",
"favicon.png": "5dcef449791fa27946b3d35ad8803796",
"flutter.js": "888483df48293866f9f41d3d9274a779",
"flutter_bootstrap.js": "ddf3c80ea7b4276b7568061f3401326c",
"icons/Icon-192.png": "ac9a721a12bbc803b44f645561ecb1e1",
"icons/Icon-512.png": "96e752610906ba2a93c65f8abe1645f1",
"icons/Icon-maskable-192.png": "c457ef57daa1d16f64b27b786ec2ea3c",
"icons/Icon-maskable-512.png": "301a7604d45b3e739efc881eb04896ea",
"index.html": "b81a71eb26eaa7bb690956dde80df349",
"/": "b81a71eb26eaa7bb690956dde80df349",
"main.dart.js": "ad325c4f56ef497bc7871bbd68509a7b",
"manifest.json": "097b38dad63d12f76ca9b3f202ee865a",
"version.json": "11d38f685667169123514a0be5b19e50"};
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
