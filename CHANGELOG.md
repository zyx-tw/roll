# Changelog

## [0.2.0](https://github.com/zyx-tw/roll/compare/v0.1.0...v0.2.0) (2026-12-20)


### Features

* **layout:** the zyx.tw frame standard from ui.zyx.tw ([#59](https://github.com/zyx-tw/roll/issues/59)) ([bafb966](https://github.com/zyx-tw/roll/commit/bafb96621642dbae14cf0cd6bf0b3ccae0bf0b0f))


### Bug fixes

* **copy:** English UI says Login and Logout ([#56](https://github.com/zyx-tw/roll/issues/56)) ([f687d7a](https://github.com/zyx-tw/roll/commit/f687d7a50ccb6aa5db96c10404c8190571cc9115))
* **corners:** keep the top corners fixed over a solid band on pages that scroll ([#55](https://github.com/zyx-tw/roll/issues/55)) ([bcfa1dc](https://github.com/zyx-tw/roll/commit/bcfa1dcff5725f7ccc64aad84c8c57929bef53ec))
* **corners:** scroll the corners away instead of a fixed edge fade ([#53](https://github.com/zyx-tw/roll/issues/53)) ([883bae3](https://github.com/zyx-tw/roll/commit/883bae38a4843e08d26457cc0adc258d47805d58))
* **layout:** theme-color is the page background ([#60](https://github.com/zyx-tw/roll/issues/60)) ([8b415b5](https://github.com/zyx-tw/roll/commit/8b415b568d1b63342f84b6c1ce3b05e0447578f7))

## [0.1.0](https://github.com/zyx-tw/roll/compare/v0.1.0...v0.1.0) (2026-12-10)


### ⚠ BREAKING CHANGES

* web keeps only sign-in and invite registration; photos live in the iOS app ([#27](https://github.com/zyx-tw/roll/issues/27))

### Features

* 8 Mbps HEVC playback copies on the GPU; app plays them with sound on silent and keeps previews on disk ([#23](https://github.com/zyx-tw/roll/issues/23)) ([32dc609](https://github.com/zyx-tw/roll/commit/32dc609b6d7ff7a637cbd2326045d4c48bdfa3eb))
* a title and a description on each photo, searchable, edited in the iOS info sheet ([#28](https://github.com/zyx-tw/roll/issues/28)) ([72aa2e5](https://github.com/zyx-tw/roll/commit/72aa2e5f9aa36f8b0080720f841f59f681231699))
* albums, made and filled from the iOS app ([#30](https://github.com/zyx-tw/roll/issues/30)) ([a069cd3](https://github.com/zyx-tw/roll/commit/a069cd3e1b8b96f7fc538b61061a4a1de022b862))
* App Attest for a full iOS session ([#15](https://github.com/zyx-tw/roll/issues/15)) ([8a54016](https://github.com/zyx-tw/roll/commit/8a54016e2078c2e2a646cb11c0879a17456b09dd))
* date search, upload and a cleaner shell ([#3](https://github.com/zyx-tw/roll/issues/3)) ([9536303](https://github.com/zyx-tw/roll/commit/95363033473b58c0c0120d0352c492cac74f925c))
* English web page ([#36](https://github.com/zyx-tw/roll/issues/36)) ([4e3a560](https://github.com/zyx-tw/roll/commit/4e3a560cd92b3ac13a6b1be15840541f1ef32f32))
* faces grouped by person, named in the search box and searchable by name ([#25](https://github.com/zyx-tw/roll/issues/25)) ([8aff40a](https://github.com/zyx-tw/roll/commit/8aff40a1940eda8202b080b25dc786c705e58690))
* iOS app that uploads originals from Photos ([#12](https://github.com/zyx-tw/roll/issues/12)) ([2ca20d2](https://github.com/zyx-tw/roll/commit/2ca20d2bcea80a64d7e645aaa3ceb2332c6aaf9e))
* **ios:** browse the whole library; passkey first, web sign-in as upload-only fallback ([#14](https://github.com/zyx-tw/roll/issues/14)) ([527b440](https://github.com/zyx-tw/roll/commit/527b4408cf714af338f3b6da6b1e3caab8a83ec6))
* **ios:** choose many items in the library and in an album; albums push for the back swipe ([#31](https://github.com/zyx-tw/roll/issues/31)) ([6853555](https://github.com/zyx-tw/roll/commit/68535555356e9330bb0f828c3f9b6e391d74546b))
* **ios:** date pill and delete in the viewer, upload bottom right, no search for now ([#18](https://github.com/zyx-tw/roll/issues/18)) ([7102358](https://github.com/zyx-tw/roll/commit/71023587dcf34b6c7d57440e0753edf7cd0e787f))
* **ios:** Liquid Glass app icon from Icon Composer ([#22](https://github.com/zyx-tw/roll/issues/22)) ([6142c89](https://github.com/zyx-tw/roll/commit/6142c89bccd59ad1a10fe8070e5753cf31145c4c))
* **ios:** Photos-style library and viewer ([#17](https://github.com/zyx-tw/roll/issues/17)) ([c5bfbb4](https://github.com/zyx-tw/roll/commit/c5bfbb4273f5e55477a9a77e2dd41b8cb4f58b3c))
* **ios:** sign in through the web page with a one-time PKCE code ([#13](https://github.com/zyx-tw/roll/issues/13)) ([42866e6](https://github.com/zyx-tw/roll/commit/42866e65ada02170c7b80c6a1ff281ca92e2eae7))
* **ios:** viewer controls as in Photos, with a strip of thumbnails and share ([#29](https://github.com/zyx-tw/roll/issues/29)) ([a9c2127](https://github.com/zyx-tw/roll/commit/a9c2127cff30450fb2493305ede2d328303ad598))
* one search box, upload status, delete to trash, opaque overlays ([#5](https://github.com/zyx-tw/roll/issues/5)) ([e6d611c](https://github.com/zyx-tw/roll/commit/e6d611c0f46238822dad082ecaf566b135e40deb))
* passkey accounts, library scan and timeline viewer ([#1](https://github.com/zyx-tw/roll/issues/1)) ([736e790](https://github.com/zyx-tw/roll/commit/736e7905c21fb15cf0e21a4fe74e0f2eafebb165))
* photo details with camera and map; drop the account button ([#19](https://github.com/zyx-tw/roll/issues/19)) ([5a34a36](https://github.com/zyx-tw/roll/commit/5a34a367c91e2fcee5e2d015b899d3f8a18775cf))
* resumable chunked upload, notice when the picker returns nothing ([#10](https://github.com/zyx-tw/roll/issues/10)) ([4f6e42a](https://github.com/zyx-tw/roll/commit/4f6e42a6df7eb2067940bfee7a32341010052d3f))
* search by meaning, text in photos and kinds of photo through the embed service ([#24](https://github.com/zyx-tw/roll/issues/24)) ([49ab8db](https://github.com/zyx-tw/roll/commit/49ab8dbb18242f7b84016d3627413d741736a026))
* search panel like gallery, results as you type ([#8](https://github.com/zyx-tw/roll/issues/8)) ([b513932](https://github.com/zyx-tw/roll/commit/b513932672e04fb01bf9da30c12198e761ac6137))
* **ui:** show the site's name after the mark, as ui.zyx.tw does ([#42](https://github.com/zyx-tw/roll/issues/42)) ([92ec93a](https://github.com/zyx-tw/roll/commit/92ec93a5ab1618ac68f36e7efdfaa6242d0c5d75))
* use the shared zyx.tw icon ([#43](https://github.com/zyx-tw/roll/issues/43)) ([6ab55cd](https://github.com/zyx-tw/roll/commit/6ab55cdab12d35c8fc1fc70174dc30f714ed0aa0))
* web keeps only sign-in and invite registration; photos live in the iOS app ([#27](https://github.com/zyx-tw/roll/issues/27)) ([dc8b05b](https://github.com/zyx-tw/roll/commit/dc8b05b4365fdcd8d6e3cc96bc9ad84b01125e15))


### Bug fixes

* info blocks all full width with the date as one, original pixel size, no place under the map ([#20](https://github.com/zyx-tw/roll/issues/20)) ([01f656c](https://github.com/zyx-tw/roll/commit/01f656c65a29c84b5b393add6bf01734c39ed631))
* **ios:** one navigation path for albums, and say why an album change failed ([#32](https://github.com/zyx-tw/roll/issues/32)) ([30d51ee](https://github.com/zyx-tw/roll/commit/30d51eed643830483e8d14adc40e3ae0c57386df))
* **ios:** show failed uploads, keep the session through server errors, no duplicate pages ([#33](https://github.com/zyx-tw/roll/issues/33)) ([1dc985f](https://github.com/zyx-tw/roll/commit/1dc985fd76474feb96773bba00b228fd47eb28e8))
* **ios:** the header shows just the item count ([#21](https://github.com/zyx-tw/roll/issues/21)) ([52561aa](https://github.com/zyx-tw/roll/commit/52561aaff83a00f3ff6fba9047ad638b1963ca3b))
* name zyx as the copyright holder in the corner tip ([#39](https://github.com/zyx-tw/roll/issues/39)) ([c9bfbd5](https://github.com/zyx-tw/roll/commit/c9bfbd50497b819a3e7d6dfa40ed6590cfc6afeb))
* no placeholder in the search field ([#9](https://github.com/zyx-tw/roll/issues/9)) ([6869f46](https://github.com/zyx-tw/roll/commit/6869f46c77c969cafa0fefdbd440dc1204060c65))
* search by meaning finds nothing below cosine 0.67 ([#26](https://github.com/zyx-tw/roll/issues/26)) ([cf031a9](https://github.com/zyx-tw/roll/commit/cf031a904d58f96f577a5da19c3b341711dd535f))
* **server:** a scan keeps titles, albums and faces ([#34](https://github.com/zyx-tw/roll/issues/34)) ([ce6fd7a](https://github.com/zyx-tw/roll/commit/ce6fd7a51a8cd973c782931d75b1441a82dc33a0))
* **theme:** whiter page background ([#46](https://github.com/zyx-tw/roll/issues/46)) ([b942f8b](https://github.com/zyx-tw/roll/commit/b942f8b85c69f196edb21481701e056709487462))
* town names reach their whole city, labels read as people say them ([#7](https://github.com/zyx-tw/roll/issues/7)) ([46d3471](https://github.com/zyx-tw/roll/commit/46d3471a5ff6688c78f2afe74982d4a82da18586))
* **ui:** set the corners 12px in, as ui.zyx.tw does ([#41](https://github.com/zyx-tw/roll/issues/41)) ([1ce9522](https://github.com/zyx-tw/roll/commit/1ce95224843366db970dc604feb4b21fb4e624ad))


### Continuous integration

* align with the house repo standard ([#48](https://github.com/zyx-tw/roll/issues/48)) ([579d7d0](https://github.com/zyx-tw/roll/commit/579d7d08100402796408d73028f55d904aaf7a62))
