# Vídeo: "Dormiu mal e acordou com fome?"

Status: prévia de 16,6 s (estilo B1, 9:16), aguardando aprovação e revisão médica. O texto vem de `reels/semana-01.md`.

- `previa.mp4` e `previa.srt`: vídeo e legenda
- `script.json`: falas e voz
- `art.cjs` e `build.mjs`: desenhos e cenas
- `audio/`: narração completa e tempos de cada palavra

## Para refazer

Requer a skill `directing-stickman-videos`. Copie esta pasta para fora do repositório e, dentro da cópia:

1. Crie a pasta `art` e rode `node art.cjs`.
2. Converta a narração: `ffmpeg -i audio/narration.m4a audio/narration.wav`.
3. Copie `bgm-morning.mp3` da biblioteca da skill para `audio/`.
4. Gere o som de sala: `ffmpeg -f lavfi -i "anoisesrc=c=brown:r=48000:a=0.25:d=20:seed=7" -af "highpass=f=90,lowpass=f=700" audio/sala.wav`.
5. Rode `node build.mjs` e depois o comando `preview` da skill em `project.json`.

## Crédito obrigatório na legenda do post

Música: "Morning", Kevin MacLeod (incompetech.com), licença CC BY 4.0. Trecho editado.
