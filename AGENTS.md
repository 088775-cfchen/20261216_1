# Game Map × p5.js 專案說明

本專案只載入 `h5p/main` 的 H5P.GameMap，並以 p5.js 顯示關卡、作答回饋與分數。

## 專案結構

```
index.html        網頁入口與 H5P 載入
bridge.js         Game Map 與 p5.js 的橋樑（H5PBridge）
sketch.js         p5.js 畫布
style.css         外層版面
h5p-fix.css       H5P iframe 內的樣式（customCss）
h5p-check.js      瀏覽器端函數庫檢查（不要改）
tools/h5p.mjs     Node 函數庫工具：check / fix / import / list（不要改）
h5p-player/       本機 h5p-standalone 3.x 播放器（不要改）
lib/p5.min.js     本機 p5.js（不要改）
h5p/main/         Game Map 內容及圖片
h5p/libraries/    Game Map 需要的共用函數庫
```

## H5P 函數庫規則

1. 函數庫只能從 Lumi 或 H5P 匯出的 `.h5p` 取得，不要自行編寫、猜版本或從 CDN 下載。
2. 匯入指令：`node tools/h5p.mjs import 檔名.h5p`。這會用新內容取代 `h5p/main`，並加入缺少的函數庫。
3. 函數庫資料夾名稱必須與 `h5p.json` 的版本相同，例如 `H5P.GameMap-1.5`。
4. `h5p.json` 的 `preloadedDependencies` 必須包含內容使用的函數庫。
5. 所有 H5P 資源放在 `h5p/main/content/`，內容使用相對路徑。
6. 玩家必須使用本機 `h5p-player/`；`librariesPath` 為 `h5p/libraries`，H5P JSON 路徑使用完整網址。
7. H5P 在 iframe 裡，調整 H5P 樣式請修改 `h5p-fix.css`，不要改函數庫原始碼。

## Game Map 橋接 API

```js
H5PBridge.on("ready", info => {})   // { library, kind, title, pages }
H5PBridge.on("page", page => {})   // { index, total, label }
H5PBridge.on("answer", result => {})
H5PBridge.on("xapi", statement => {})
H5PBridge.goTo(index)              // 開啟指定關卡（index 從 0 開始）
H5PBridge.reset()
H5PBridge.showSolutions()
H5PBridge.score()
H5PBridge.records
H5PBridge.toCSV()
```

Game Map 的鎖定關卡不能由橋接程式繞過；關卡是否可開啟由 H5P 自己判斷。
