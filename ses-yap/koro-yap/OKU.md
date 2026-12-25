# Zikrin nefesi
`ses-yap/koro/*.flac`: söz değil nefes öndedir. Üç katman karışır: altta üretilmiş erkek mırıltısı (oyunun ilk "hu"su), üstünde gerçek nefes kayıtları (OpenGameArt breath-1/2/3, CC0) ve "hay/ey/hu" ağız biçimli fısıltı.
Sıra: `adamlar.py` → `solo.py hay|ey|hu` → `nefesli.py`. `nefes_olc.py` tınıyı ve havanın payını ölçer. (`kala.py`, `secme.py` önceki denemedir, kullanılmaz.)
Fısıltının ağız biçimi Piper `en_US-libritts_r-medium` modelinden gelir. Ses verisi: LibriTTS-R, Google, CC BY 4.0, openslr.org/141.
