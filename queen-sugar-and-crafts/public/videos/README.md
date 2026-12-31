# Videos

- `cake-showcase.mp4`: shown in the Craftsmanship section (`craft.video` in `src/data/site.ts`). Poster: `public/images/cakes/cake-video-poster.jpg`.
- Homepage hero: no video yet, so the hero shows a photo. To add one, save an MP4 as `hero.mp4` and set `hero.videoSrc: "/videos/hero.mp4"` in `src/data/site.ts`. A landscape (16:9) clip works best for the hero.
- Gallery videos: add an entry in `src/data/catalog.ts` (see the commented example) with a poster photo.

Keep each file under 10 MB. Compress with ffmpeg (web-ready, keeps audio at 64 kbps):

    ffmpeg -i input.mov -vf "scale=-2:720" -c:v libx264 -crf 28 -preset slow -c:a aac -b:a 64k -movflags +faststart output.mp4

To avoid using Vercel bandwidth, host the video on YouTube, Vimeo or Cloudinary and set `embedUrl` instead of `videoSrc`.
Always keep a poster image.
