Optional background music
=========================

The site already plays an original music-box melody that is generated
in the browser, so no audio file is needed.

If you'd rather use your own track:
  1. Put a royalty-free / properly licensed file here, e.g. lily.mp3
  2. In src/config/letter.ts set:  music.src = 'music/lily.mp3'

Music never autoplays — it only starts when the music button is tapped.
If the file can't be loaded, the built-in music box is used instead.
