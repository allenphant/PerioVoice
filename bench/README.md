# 中文數字壓力測試

6 個合成音檔，單聲道 16 kHz PCM。根目錄為 eSpeak NG cmn，neural 為 Piper zh_CN-huayan-medium，每 12 碼合成後串接。speed 是合成控制參數，實際秒數見 JSON。兩組使用相同數字序列。repeat 為 12 組三四，fast 為加速版，quadrant 為 96 個單碼數字，等同八顆牙的數值量。這是純數字辨識壓力測試，未插入繞回或牙科口令，不能直接當 SOP 口令匯入。

每組的 result.json 包含預期序列、實際辨識、音長及 Levenshtein 編輯距離（插入、刪除與替換次數合計）。本次直接用 Python Vosk 0.3.45 與 vosk-model-small-cn-0.22，字典限制為零至九，每次送 4000 個取樣點。未經實體麥克風。與手機 WASM、Web Speech 或真人辨識率不可互換。eSpeak 部分長序列解碼曾出現搜尋範圍因記憶體上限而縮減的警告。

| 音檔 | 碼數 | eSpeak NG 編輯數 | Piper 編輯數 |
|---|---:|---:|---:|
| repeat |24|12|0|
| fast |24|12|0|
| quadrant |96|66|4|

Piper 長序列輸出 92 碼。即使少 4 碼後仍可配成 46 對，順序也可能已經錯位。請核對每顆牙及繞回位置，不可自動補數。

## 重跑

Linux 需要 ffmpeg、Python 3.12、vosk==0.3.45、espeakng-loader==0.2.4、piper-tts==1.3.0。使用下方原始模型，Piper 的 onnx 與 onnx.json 放在一起。重新合成的音訊可能有差異。先備份結果再重跑。

    python test.py /path/to/vosk-model-small-cn-0.22
    python neural.py /path/to/vosk-model-small-cn-0.22 /path/to/zh_CN-huayan-medium.onnx

- https://alphacephei.com/vosk/models/vosk-model-small-cn-0.22.zip
- https://huggingface.co/rhasspy/piper-voices/tree/main/zh/zh_CN/huayan/medium

## 下一輪評估

固定牙位標準答案，加入繞回、缺牙、出血、十以上與口誤回退。各組測不同人聲、語速、口罩與吸唾噪音。分開記錄數字編輯距離、完整 PD／AL 位點正確率、整象限全對率和首個錯位位置。另做真人盲測確認泛化能力。

## 離線漏碼的原因與修正

上表 Piper 長句漏掉的 4 碼都是「五五」只聽到一個「五」。Vosk 會用字典裡的詞句估算「下一個字」的機率。原本字典是十個單獨的數字，等於告訴它每次只報一碼，因此每多聽一碼都要扣分。「五」沒有子音開頭，兩個連在一起時沒有明顯斷點，扣分後就被合成一個長音。

digits.js 改用 0–9 所有兩兩組合各出現一次的數列，任何數字或組合都沒有特別加分。仍可能合併的長音「一」「二」「五」只會標示出來請人核對，不會自動補碼。

compare.mjs 直接用網頁的 vosk.js 與模型在 Node 執行，比較同一批音檔的前後結果。clip 是音檔重播（16 kHz、每批 4000 點），mic 是麥克風設定（48 kHz、每批 4096 點，由同一音檔升頻）。完整數字見 offline-comparison.json，下表為 clip。

| 音檔 | 碼數 | 漏碼 | 多碼 | 錯碼 |
|---|---:|---:|---:|---:|
| 原本 3 段 Piper | 144 | 4 → 1 | 0 → 0 | 0 → 0 |
| Piper 變速、變調、小聲、回音、雜訊，30 段 | 1440 | 39 → 21 | 0 → 2 | 2 → 0 |
| 另一組真人音素合成的隨機數列，60 段 | 2160 | 196 → 115 | 0 → 5 | 33 → 35 |

隨機數列剩下的漏碼多在「二二」「八」「六」，語速越快越多。修正後疑似漏碼的標示，在 30 段 Piper 變化音檔中指出 21 個漏碼裡的 17 個，在隨機數列中只指出 115 個裡的 38 個，約三到五成是誤報（原本 3 段標了 4 處，只有 1 處真的漏碼）。沒有標示不代表沒有漏碼。全部都是合成音，未驗證真人、口罩及診間噪音。

重跑需要 ffmpeg、mbrola 與 mbrola-cn1，約三分鐘。

    python3 bench/more.py /tmp/clips
    node bench/compare.mjs /tmp/clips
