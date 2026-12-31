# Videos

- `hero.mp4`: the homepage hero (set in `src/data/site.ts`, `hero.videoSrc`).
- `process.mp4`: the Craftsmanship section video (`craft.video.videoSrc`).
- Gallery videos: referenced from `src/data/catalog.ts` (`videoSrc`).
- The files currently here are tiny placeholders. Replace them with your own.

Keep each file under 10 MB. Compress with ffmpeg (720p, no audio, web-ready):

    ffmpeg -i input.mov -vf "scale=-2:720" -c:v libx264 -crf 28 -preset slow -an -movflags +faststart output.mp4

To avoid using Vercel bandwidth, host the video on YouTube, Vimeo or Cloudinary and set `embedUrl`
instead of `videoSrc`. Always keep a poster image.
