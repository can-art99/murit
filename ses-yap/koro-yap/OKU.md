# Zikir korosu
`ses-yap/koro/*.flac`: "hay", "ey" ve "hu" diyen erkek toplulukları. Kişiler tek tek bir konuşma modeline söyletildi, perdeleri dalga korunarak (PSOLA) yaklaştırıldı, sonra kalabalık olarak karıştırıldı.
Sıra: `adamlar.py` (erkek sesleri bulur) → `solo.py hay|ey|hu` → `secme.py` (sözü en net duyulanları seçer).
Model: Piper `en_US-libritts_r-medium` (github.com/k2-fsa/sherpa-onnx, tts-models). Ses verisi: LibriTTS-R, Google, CC BY 4.0, openslr.org/141.
