---
title: H5P × p5.js 萬用專案：任何 H5P 題型都能接　作業筆記

---


# H5P × p5.js 萬用專案：任何 H5P 題型都能接　作業筆記

:::info
🌐 **作品網站（可直接執行）**：https://088775-cfchen.github.io/20261216_1/
📦 **程式碼壓縮檔下載**：https://088775-cfchen.github.io/20261216_1/%E7%B9%B3%E4%BA%A4/H5P%E8%90%AC%E7%94%A8%E5%B0%88%E6%A1%88_20261216/H5P%E8%90%AC%E7%94%A8%E5%B0%88%E6%A1%88_20261216_%E7%A8%8B%E5%BC%8F%E7%A2%BC.zip
💻 **GitHub 原始碼**：https://github.com/088775-cfchen/20261216_1
📝 **HackMD 筆記**：https://hackmd.io/@cfchen/Bkv7W5J-7l
:::

## 詢問AI_1

> 需求卡｜結果：成功｜2026/12/16 10:49:42

:::success
```tex!
【角色】你是熟悉 p5.js、H5P 與 h5p-standalone 的網頁工程師，請用國中老師聽得懂的說法解釋你改了什麼
【本專案需求書】
1. 放入我的 H5P，請 AI 補齊函數庫：我從 Lumi（或 H5P 網站）匯出了一個「（填題型，例如：拖放題）」的 .h5p，請帶我把它放進 h5p/main，並依照檢查報告補齊缺少的函數庫
2. H5P → p5.js（依我的題型串接）：H5P 換頁／作答時，p5.js 畫面跟著改變：換到第幾頁就畫第幾段的動畫，答對答錯有不同效果
3. p5.js → H5P（按 p5.js 控制 H5P）：p5.js 上的頁籤或按鈕可以控制 H5P：跳頁、重新作答、顯示答案
4. 作答紀錄、總分與 CSV：作答紀錄放在下方，同一題只算最後一次，最後顯示總分，可以匯出 CSV
5. 修正：H5P 沒出現或出現錯誤訊息：H5P 沒有出現（或出現錯誤），請依照我貼上的錯誤訊息找出原因並修正
【目標】依照本專案需求書，做出「H5P × p5.js 萬用專案：任何 H5P 題型都能接」
【使用對象】國中生，電腦與手機都會使用
【內容】我會貼上「H5P 載入檢查報告」或 node tools/h5p.mjs check 的結果（整段複製）
【版面】題目在上方、四個選項兩欄排列；手機寬度時改成一欄
【互動】bridge.js 已經把所有題型包成 on('page')、on('answer')、on('time')；我的題型是「（填題型）」，如果 bridge.js 還沒支援這個題型的換頁，請在 bridge.js 的 attach() 補上這個題型的寫法
用 H5PBridge.goTo(i)、reset()、showSolutions()；p5.js 不需要知道是哪一種題型
【限制】執行環境：本機用 Live Server（或提示教練的網頁預覽）開啟，最後放 GitHub Pages。H5P 播放器用資料夾內的 h5p-player/（h5p-standalone 3.x），不要改用 CDN，也不要嵌入別人網站的 iframe。所有 H5P 內容共用 h5p/libraries；函數庫資料夾名稱必須是「機器名稱-主版本.次版本」（例如 H5P.MultiChoice-1.16），而且要和 h5p.json 寫的版本一模一樣；content.json 用到的每一個函數庫都要列在 h5p.json 的 preloadedDependencies，否則會出現 Unable to find constructor。不要修改、也不要自己寫或猜 h5p/libraries 裡的程式碼；缺函數庫時請告訴我要從哪種 .h5p 匯入，並用 node tools/h5p.mjs 檢查。H5P 會放在 iframe 裡：bridge.js 已經監聽 iframe 裡的 H5P.externalDispatcher；外面網頁的 CSS 管不到 iframe，改 H5P 樣式要寫在 h5p-fix.css。這一步只能修改 h5p/main/h5p.json；請先告訴我要執行哪些指令（例如 node tools/h5p.mjs import 檔名.h5p），再根據我貼上的報告說明下一步
【驗收條件】
1. 當我開啟網頁，應該看到我的 H5P，而且下方沒有出現「H5P 載入檢查」黃色報告
2. 當我執行 node tools/h5p.mjs check，應該看到「✅ 全部通過」
3. 當我在 H5P 換到第 2 頁，應該看到 p5.js 的標題換成第 2 頁的名稱
4. 當我答錯 1 題，應該看到 p5.js 出現紅色提示
5. 當我點 p5.js 的第 3 個頁籤，應該看到 H5P 跳到第 3 頁
6. 當我按「重新作答」，應該看到 H5P 和得分都歸零
7. 當我同一題答兩次，應該看到總分只算最後一次
8. 當我按匯出，應該下載 CSV，用 Excel 打開中文不會亂碼
9. 當我重新整理網頁，應該看到 H5P 正常出現，F12 Console 沒有紅字

【回覆方式】
請提供修改後「完整」的檔案內容（不要只給片段），並註明檔名；最後用繁體中文三行以內說明你改了什麼。
```
:::

## 詢問後_程式碼_1
::::spoiler 按下顯示_程式碼_1
:::info
（這次沒有修改程式檔）
:::
::::

![貼圖_1]()

---


## 作業檢核清單

> 完成 2 / 10 項（打包時間：2026/12/16 12:18:39）

- [x] 有詢問 AI 的筆記紀錄（1 段）
- [x] 驗收條件全部通過（5 / 5）
- [ ] 筆記有網頁截圖（0 張）
- [ ] 反思三題都寫了（0 / 3）
- [ ] h5p/main 是我自己的內容（不是範例）　*自行勾選*
- [ ] node tools/h5p.mjs check 全部通過　*自行勾選*
- [ ] 影片、圖片都放在 h5p/main/content 裡（沒有外部網址）　*自行勾選*
- [ ] 雙向串接都正常　*自行勾選*
- [ ] 總分正確、CSV 不亂碼　*自行勾選*
- [ ] 手機寬度不會左右捲動　*自行勾選*
