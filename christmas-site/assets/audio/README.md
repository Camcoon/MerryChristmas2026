# Background music

Drop the song (or songs) for the site in this folder, then run the sync script
from the repository root:

```bash
node christmas-site/scripts/sync-globe-images.js
```

The script writes the ordered track list to `js/globe-images.js` as
`window.SITE_AUDIO`. The page never guesses filenames at runtime, so nothing
plays — and no audio is requested — until a track is listed there.

## Supported formats

| Format | Extension | Notes |
| --- | --- | --- |
| MP3 | `.mp3` | **Recommended.** Plays in every browser, including iPadOS/iOS Safari. |
| MPEG-4 audio | `.m4a` | **Recommended for Apple devices.** Small files, hardware-friendly. |
| Ogg Vorbis | `.ogg` | Works in Chrome/Firefox; not reliably supported in Safari. |
| WAV | `.wav` | Works everywhere, but files are much larger. |
| FLAC | `.flac` | Keep out of the site folder: Safari cannot play it reliably. |

For a Christmas page opened on an iPad, export the track as **`.m4a` (AAC)** or
**`.mp3`** at 128–192 kbps mono or stereo. Keep each file under about 6 MB so
the first tap starts quickly.

## Naming and ordering

Tracks play in natural filename order:

```
01-o-come-all-ye-faithful.mp3
02-silent-night.m4a
03-have-yourself-a-merry-little-christmas.mp3
```

- Start with a two-digit number (`01-`, `02-`, …) to choose the order.
- Letters, numbers, spaces and accents are fine; the sync script URL-encodes them.
- A single track loops. Two or more advance to the next track when one ends.
- Files whose names start with `.` (including `.gitkeep`) are ignored.

## Privacy

Audio files are ignored by git, exactly like the photos in `assets/images/`.
They stay on this machine and are never committed or pushed. Only this README
and the empty `.gitkeep` placeholder are tracked.

## Music stays opt-in

The header shows a **Music: On / Off** pill once at least one track is listed.
The gift cover also offers **Unwrap Gift** (music on) and **Open without music**
(silent). Audio only starts inside that tap, so browsers and iPadOS allow it.
If this folder is empty, the pill hides and the page stays silent with no failed
audio requests.
