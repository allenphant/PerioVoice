# PerioVoice
Node 22.12+。執行 npm ci，再用 npm run dev 於 localhost 試用。npm test 驗證狀態機。npm run build 產生 dist，node bundle.mjs 另產生上一層的單檔 HTML。check.mjs 使用 Linux Chromium 及 localhost 3000 驗證示範操作。

語音依賴瀏覽器 SpeechRecognition zh-TW，需要麥克風權限及支援的環境，可能送雲端。無自訓模型。請限用模擬資料。網頁主頁的已確認資料暫存於本分頁，關閉前請匯出完整版。未填 PD/AL 為 null，BOP 未記 null、出血 true、未出血 false。動搖度和根叉未記為 null，0 代表檢查過而且正常。根叉僅大臼齒及 14、24 可編輯。以牙位推估的牙根數和模型形狀均須另作臨床確認。

按範例演示再確認，重複五次可完成 Q1。每批數字以 PD、AL 成對解析，三對一面。可分批寫入，外側全數完成才允許繞回。中文十至十九需分隔，阿拉伯兩位數請用斜線，例如 10/11。請核對轉錄原文與位點，無法保證找出漏報的整對數字。回退清除最近一面，含 BOP。點表格可更正。

兩位數字接「出血」或「未出血」，又剛好是目前象限未缺牙的牙號時，例如 Q1 的「一六出血」，無法分辨是 16 號牙還是 PD 1／AL 6。停止錄音後會先詢問，選好才能確認寫入。直接說「一六外側近心出血」或輸入「1/6出血」不會詢問。Q3、Q4 的常見深度如「三四出血」「四五出血」也是牙號，同樣會詢問。連報「一六、一七出血」時，17 選為牙號後會接著問 16。說「16號出血」就一定是牙號，只會問位點。

## 口令和聽不懂的話

words.js 把不同的說法換成同一套用詞。畫面照 SOP v3.0 寫外側、內側，頰側、唇側、buccal、顎側、舌側、palatal、lingual、遠中、BOP 等只是聽得懂的同義詞。牙號可以說「16 號」或「十六」。

- 幾顆一起報：「一六、一七動搖度二」兩顆都記。前面的數字也可能是深度時會先問。
- 出血：報完一面可以說「遠心出血」「近心遠心出血」「都出血」。新的一批先說「出血」，記在前一批最後一點，畫面會寫出是哪一點。位點還沒有數字就說它出血，會提醒可能漏了一組。
- 更正：「不對」後面接新的數字，等於重報最近一面。退到完全空白後，可以重新標缺牙。
- 閒話：不含數字的話放旁邊，畫面看得到，不會記錄，後面照收。含有數字的會停下來問，避免後面錯位。
- 十以上：「十」後面緊接數字時，只有一種拆法合理才直接收，否則列出來選。用 7/10 這種寫法不會有疑問。

## 分級標準

scales.js 寫出每一級的意思。動搖度可選健保紀錄表（1 已會搖、2 水平小於 1 mm、3 水平 1 mm 以上、D 垂直可下壓）或 Miller，根叉可選 Hamp 或 Glickman。預設是健保紀錄表和 Hamp，尚未由牙醫確認。換標準不會換算數字，已記的分級會改回未記，可以復原。舊檔裡的 0 看不出有沒有檢查，匯入後標成「0？」。舊檔有分級但沒寫標準時，會標「標準未註明」，由使用者選擇。

完整版匯出多了 mobility_scale、furcation_scale 和 unsure。SOP v3.0 標準版的欄位、順序和數值不變，未記照舊寫 0，D 寫成 3，匯出前會列出來。

## 少見的數值

limits.js 集中放提醒的門檻，目前是 PD 0、PD 10 以上、AL 超過 15、AL 比 PD 多 5 以上、PD 比 AL 多 4 以上，以及同一面相鄰兩點差 5 以上。超過只會標橘色虛框並請使用者再確認，不會擋下寫入。這些數字由 AI 提出，尚未由牙醫確認。

參考
- https://www.periodontalchart-online.com/
- https://bola.ai/solutions/voice-perio/
- https://developer.mozilla.org/en-US/docs/Web/API/SpeechRecognition

## GitHub Pages

npm run pages 會重新打包並更新 docs 資料夾。在 GitHub 的 Settings → Pages 選「Deploy from a branch」，指定含 docs 的分支與 /docs，網站就會放在 https://帳號.github.io/PerioVoice/ 。docs 是產物，請勿手改。改了程式後要重跑 npm run pages 並提交 docs，網站才會更新。網址是公開的，限用模擬資料。

## 照唸練習

按下麥克風後，畫面會顯示「三四五五二二、五五三四一一」供試報數，共 12 碼。停止後文字會留著，方便和草稿核對，確認寫入或取消後消失。這是練習文字，不是病人資料。按「不顯示」會關閉並記在這台裝置，麥克風下方的「顯示照唸文字」可再打開。

## 手機與透視版

使用 npm run build，dist 可由 HTTPS 網站的根目錄或子路徑提供，或在同一台電腦執行 python -m http.server 3000 --directory dist 以 localhost 試用。Web Speech 依瀏覽器服務而定。選「離線數字」後再按麥克風才會載入 Vosk WASM 與模型。離線模式只提供單碼數字辨識，指令和十以上數值需手填，分外內側錄音。頁面與模型快取依賴瀏覽器儲存空間，可被清除。僅保存引擎選擇與程式資源，重新整理會清除紀錄。單檔 HTML 不包含 Vosk。手機瀏覽器需允許麥克風、WebAssembly 與網站儲存空間。

透視模式的色帶對應目前選用的 PD 或 AL，單位為毫米，並非診斷分級。紅圈代表 BOP 陽性，灰色框與叉號代表缺牙，M 和 FI 為非零的分級。資料為已確認紀錄。點選牙位可查看詳細資料。

regress.mjs 重現草稿切換問題並檢驗畫布大小。localtest.mjs 使用 Chromium 模擬麥克風與離線重載。bench/README.md 為合成測資說明。

public/local/vosk.js 為 vosk-browser 0.0.8，cn022.tar.gz 由 vosk-model-small-cn-0.22 重新壓縮並將根目錄改為 model。兩者採 Apache 2.0。
https://github.com/ccoreilly/vosk-browser
https://alphacephei.com/vosk/models

## 逐牙預覽與重錄

預設為全口展開，可切換牙根透視。點選牙位可看兩個方向的單顆牙圖。牙根採用程序建模，依牙別給定橢圓截面、彎曲和分叉位置，以隱式曲面平滑連接根幹。這是常見形態示意，智齒和其他解剖變異無法從 PD／AL 推算。牙根形態與比例參照以下頁面中的圖及文字。

- https://en.wikipedia.org/wiki/Maxillary_canine
- https://en.wikipedia.org/wiki/Maxillary_first_premolar
- https://en.wikipedia.org/wiki/Maxillary_first_molar
- https://en.wikipedia.org/wiki/Mandibular_first_molar

點「試看逐牙報數」會逐組注入模擬文字。兩種語音引擎都使用部分結果更新暫存的模型、牙面卡和表格，延遲視引擎回傳頻率而定。這些結果可能修訂，橘框提示錄音時已完整的面數值有變動，無法推斷所有漏報位置。離線模式也會用橘框標出拖得較長的「一」「二」「五」，可能是重複的數字少聽到一次。這只是提醒，不會補碼，也可能誤報或漏標。停止後點草稿牙面，若裝置允許 MediaRecorder，會提供依回傳時間估算的片段，支援整段回放。按「重錄這一面」，再按「停止」，檢查辨識與取代的碼數，更新草稿。若漏兩碼，請核對後將取代長度從六碼改四碼，以便後續位點重新配對。跨批次、跨指令的更正請用原文字框核對。取消與確認後會清除這一批錄音。使用瀏覽器語音時音訊仍可能送往外部服務。只使用模擬資料。

測試指令（Linux Chromium，localhost:3000）
- npm test 執行狀態機、用詞、分級與更正邏輯，並在 Node 以實際的 Vosk 與模型重播 Piper 音檔，檢查漏碼
- node livecheck.mjs 執行手機尺寸的模擬 Web Speech、錄音、單面重錄和取消測試
- node localtest.mjs 使用合成音檔、虛擬麥克風、Vosk、斷網重載及錄音測試
- node profile.mjs 和 node views.mjs 產生比較截圖

## 牙根透視、點雲與全口展開

使用 npm run build 後將 dist 內容放在網站根目錄或子路徑，以 HTTPS 或 localhost 提供。預設顯示全口展開，/radio.html 顯示牙根透視，/dots.html 為 3D 點雲，/pano.html 為全口展開。切換時使用畫面上的按鈕可保留草稿，開新頁面或重新整理會清除未確認的草稿和錄音。同一視圖按第二次可回正。WebGL 2 無法啟用時改顯示二維牙位圖。網頁在連線時優先向網站讀取新版 HTML，安裝快取後支援離線重開。首次離線模型載入仍需要網路。單檔 HTML 不包含離線模型。

點雲以水平切面與牙冠、牙根三角網格的交點作圖。全口圖為二維示意，依 FDI 牙序排列。放大區跟隨最近報數的牙位，下一個輸入目標顯示於語音區。內側報數依然遠心到近心，放大區和紀錄表都照面對患者的方向排，右側象限左邊是遠心，左側象限左邊是近心。切換 PD 與 AL 會更新標記的著色依據。

執行 node displaytest.mjs 測試手機尺寸、無 WebGL 備用顯示和內外側配對。node navigation.mjs 測試模擬逐牙、牙根詳圖與離線入口。需先啟動 localhost:3000 及安裝 Chromium。

## 患者展示

報數期間維持原紀錄畫面。停止錄音、確認寫入至少一組 PD / AL 且無待確認輸入後，可按「患者展示」。每顆牙預選已測 PD 最大的位點。切換立體牙齦、透視牙根與探診剖面，按「播放探診」觀看探針移動。返回紀錄保留原游標。

建置後可用 /patient.html 直接試看獨立模擬案例，不會寫入紀錄。幾何為衛教示意，齦緣位置依 AL 減 PD 估算，立體圖有顯示範圍限制。鄰牙僅供定位，未使用患者口掃或影像，不能用於推定骨缺損。
以 localhost:3000 提供 dist 目錄後，執行 node patient-test.mjs 驗證桌機及手機尺寸。

## 模擬測資與語音重測

在首頁按「測資」另開 /sample.html。四象限依 SOP 產生 168 個位點，含 4 顆缺牙，匯出檔名帶 sample。與新紀錄分頁互相獨立。單檔 HTML 無此入口。
測資頁下方提供 6 段純數字音檔，獨立於全口案例。模型在首次按辨識時才載入。音檔需連線讀取。執行 node sample-test.mjs 會測試首頁、分頁隔離和三種尺寸，並逐檔送入瀏覽器 Vosk，以 16 kHz 單聲道、每批 4000 點解碼，將逐碼比對結果存入 bench/browser-results.json。編輯距離為插入、刪除、替換的最少次數。此測試略過麥克風及口令解析。虛擬麥克風流程另見 localtest.mjs。

## 全口展開與象限判讀

上方全口圖保留逐牙定位和六點彩點。下方判讀表依患者右至左、與全口圖相同的 FDI 方向顯示當前象限，手機可橫滑。右側象限每牙由左至右為遠心、正中、近心，左側象限為近心、正中、遠心。放大卡、紀錄表、缺牙選單和患者說明也用同一個方向。手機錄音時收起判讀表，停止後恢復。
PD 預設 4 mm 橘、6 mm 紅，門檻僅供提示，可在當頁調整，連動全口圖的 PD 色階。BOP 紅點為出血、減號為未出血、空圈為未記。AL 折線向下遞增，超過 10 mm 改用 20 mm 上限，缺牙與未測不連線。FI 為單牙分級，沒有根叉入口資料。數值及曲線不代表實際骨高度。
測試請執行 node clinical-test.mjs、node case-export-test.mjs。

## 試用版驗收與資料生命週期

首頁「紀錄管理」提供四象限核對、匯入和清空。分頁儲存空間可用時，主頁會將已確認資料及象限、繞回狀態存入 sessionStorage。每個入口分別暫存，不存原始音檔、尚未確認的文字、復原歷史或臨時門檻。相同分頁重整時提示復原。分頁複製或瀏覽器還原可能保留內容。暫存未加密，共用電腦務必清空，限用模擬資料。範例與患者示範頁、file 單檔不啟用暫存。

匯出含 BOP 版本可完整保留 32 顆牙和已記數值。標準版沒有 BOP，匯入時視為未記。兩版均不含游標或繞回指令，只能依測量資料還原進度。若剛完成外側而未填任何內側數值，請再次繞回。匯入僅接受按 SOP 連續量測的資料，重複牙號、異常分級、缺牙仍有資料或中斷的位點會被拒絕，必須明確確認才會取代資料。

執行 npm run build，再執行 python3 portable.py 產生電腦離線包。解壓後執行 python3 launch.py --no-browser 啟動 127.0.0.1:37641。離線包停用瀏覽器雲端語音，只提供 Vosk 數字和手動輸入。從專案執行 node portable-test.mjs，以阻擋外部網站請求的 Chromium 驗證虛擬麥克風及 Piper 重播。

主站以 python3 -m http.server 3000 --directory dist 啟動後，執行 npm test 及 node acceptance.mjs 驗證四象限、重整、缺牙、BOP、JSON 及患者展示。分開執行 node livecheck.mjs、node navigation.mjs、node regress.mjs、node clinical-test.mjs、node case-export-test.mjs、node patient-test.mjs、node localtest.mjs 檢查其他流程。自動化使用 Linux Chromium 模擬視窗和虛擬音訊，未驗證真人、診間噪音及手機硬體。
