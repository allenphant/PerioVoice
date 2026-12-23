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
