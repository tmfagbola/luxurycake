# Videos

No videos are included yet. The site shows photos until you add them.

- Homepage hero: save as `hero.mp4`, then set `hero.videoSrc: "/videos/hero.mp4"` in `src/data/site.ts`.
- Craftsmanship section: save as `process.mp4`, then set `craft.video.videoSrc: "/videos/process.mp4"`.
- Gallery videos: add an entry in `src/data/catalog.ts` (see the commented example) with a poster photo.

Keep each file under 10 MB. Compress with ffmpeg (720p, no audio, web-ready):

    ffmpeg -i input.mov -vf "scale=-2:720" -c:v libx264 -crf 28 -preset slow -an -movflags +faststart output.mp4

To avoid using Vercel bandwidth, host the video on YouTube, Vimeo or Cloudinary and set `embedUrl` instead of `videoSrc`.
Always keep a poster image.
