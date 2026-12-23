from pathlib import Path
from zipfile import ZipFile, ZIP_DEFLATED
with ZipFile("../PerioVoice-local.zip","w",ZIP_DEFLATED) as output:
    for path in Path("dist").rglob("*"):
        if not path.is_file():
            continue
        if path.suffix == ".html":
            output.writestr(path.as_posix(),path.read_text().replace('<html lang="zh-Hant">','<html lang="zh-Hant" data-local-only>'))
        else:
            output.write(path)
    output.write("launch.py")
    for package in ["three","lucide"]:
        output.write("node_modules/"+package+"/LICENSE",package+"-LICENSE.txt")
    output.writestr("START.txt","""PerioVoice 電腦離線試用版
解壓縮整個資料夾，需 Python 3.9 或更新版。請使用 Chrome 或 Edge。
Windows 在本資料夾開啟終端機，輸入 py launch.py
macOS 或 Linux 輸入 python3 launch.py
網址 http://127.0.0.1:37641/ 僅供同一台電腦使用，結束時按 Ctrl+C。
首次按麥克風從本機載入 Vosk，再按一次開始報數。只支援 0–9 單碼。
請以測資熟悉流程，指令及 10–19 mm 請改用文字。未經臨床驗證，限模擬資料。
關閉前請匯出含 BOP 完整版，共用裝置請在紀錄管理清空。錄音不匯出。
本包含 Three.js、Lucide、vosk-browser 與重封裝的 vosk-model-small-cn-0.22。
Vosk 授權見 dist/local/Apache-2.0。合成測資使用 Piper huayan-medium 及 eSpeak NG。
""")
