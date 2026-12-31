# Vídeo: "Dormiu mal e acordou com fome?"

Status: Reel completo de 34,9 s (estilo B1, 1080x1920, voz Antônio), aguardando revisão médica e nome, CRM e RQE. O texto vem de `reels/semana-01.md`.

- `reel-sono-e-fome.mp4` e `reel-sono-e-fome.srt`: vídeo e legenda
- `script.json`: falas e voz
- `art.cjs` e `build.mjs`: desenhos e cenas
- `audio/`: narração completa e tempos de cada palavra

## Para refazer

Requer a skill `directing-stickman-videos`. Copie esta pasta para fora do repositório e, dentro da cópia:

1. Crie a pasta `art` e rode `node art.cjs`.
2. Converta a narração: `ffmpeg -i audio/narration.m4a audio/narration.wav`.
3. Copie `bgm-morning.mp3` da biblioteca da skill para `audio/`.
4. Gere o som de sala: `ffmpeg -f lavfi -i "anoisesrc=c=brown:r=48000:a=0.25:d=20:seed=7" -af "highpass=f=90,lowpass=f=700" audio/sala.wav`.
5. Rode `node build.mjs` e depois o comando `preview` da skill em `project.json`, com `--seconds 34.9`.
6. Ajuste o volume: `ffmpeg -i output/preview.mp4 -c:v copy -af "volume=5.6dB,alimiter=limit=0.80:level=false:attack=3:release=60" -c:a aac -b:a 192k reel.mp4`.

## Crédito obrigatório na legenda do post

Música: "Morning", Kevin MacLeod (incompetech.com), licença CC BY 4.0. Trecho editado.
