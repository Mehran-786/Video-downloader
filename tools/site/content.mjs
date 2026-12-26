// All page text lives here. Edit this file, then run: node tools/site/build.mjs
// Catchy homepage titles, taglines and feature boxes are in hooks.mjs.
// Mini markup: "## heading", "### heading", "- list item", "| table | row |", **bold**, `code`, [text](link).
// Only state what the backend really does: MP3 is 192/128 kbps, video is whatever the platform serves.

export const EMAIL = 'downsocial.net@gmail.com';
export const UPDATED = '2026-12-27';

// The contact page is intentionally the same on every site.
export const contact = {
  title: 'Contact downsocial Support',
  desc: 'Contact downsocial support about a link that will not download, a copyright request or a privacy question. Email us and we usually reply in 1 to 2 business days.',
  h1: 'Contact downsocial Support',
  intro: 'One support desk handles every downsocial tool: YouTube, TikTok, Instagram, Facebook, Snapchat and Threads.',
  body: `
## Email us
Write to [${EMAIL}](mailto:${EMAIL}). We usually reply within one to two business days.
## Reporting a link that will not download
Please include these three things so we can reproduce the problem:
- The full public link you pasted
- Your device and browser, for example iPhone with Safari or Windows with Chrome
- The message you saw on screen
## Check this first
Open the link in a private browser window. If you cannot watch the video there without logging in, it is not public and the downloader cannot fetch it.
## Copyright and removal requests
We do not host videos. If you own content and want a specific link blocked in our tools, email us with the subject "Copyright request", the exact link and proof that you are the rights holder.
## Privacy questions
Read the [Privacy Policy](privacy.html) first. If something is unclear, email us with the subject "Privacy".`,
};

const T = {};

/* ------------------------------------------------------------------ MAIN */
T.main = {
  name: 'Social Media', color: '#4dabf7', icon: 'fas fa-globe', label: 'downsocial',
  home: {
    notif: ['Six platforms, one box', 'Paste a public link from YouTube, TikTok, Instagram, Facebook, Snapchat or Threads.'],
    faq: [
      ['What is downsocial?', 'downsocial is a free website that saves public videos from YouTube, TikTok, Instagram, Facebook, Snapchat and Threads as MP4 or MP3 files. It runs in the browser and needs no account or app.'],
      ['How do I download a video from a link?', 'Copy the link from the app with Share, then Copy Link. Paste it into the box on this page, tap Download Video and choose a video or audio button.'],
      ['Which platforms are supported?', 'YouTube, TikTok, Instagram, Facebook, Snapchat and Threads. Each one also has its own page with platform-specific instructions.'],
      ['Is it really free?', 'Yes. There is no subscription and no account. A short per-minute request limit protects the server from bots, and normal use does not reach it.'],
      ['What video quality will I get?', 'The best version with sound that the platform makes available for that post. That is commonly 720p or 1080p on TikTok, Instagram and Facebook, and often 360p on YouTube. Files are never upscaled.'],
      ['What is the MP3 bitrate?', 'HQ MP3 is 192 kbps and Normal MP3 is 128 kbps.'],
      ['Can I download private videos with this box?', 'No. This box only reads posts that anyone can open without logging in. For a video your own account is allowed to watch, the separate Private Downloader works from the page source you copy yourself.'],
      ['Do you store the videos?', 'No. Files are streamed through the server to your device and are not kept. The link result is remembered in memory for about two minutes so a second tap is faster.'],
      ['Is downloading videos legal?', 'It depends on the video, the platform rules and your country. Videos belong to their creators. Save only content you own or have permission to keep, and do not re-upload or sell it.'],
    ],
    article: `
## Which downloader should you use?
The box above accepts every supported link. The dedicated pages use the same engine and add instructions, limits and troubleshooting for one network.
| Platform | What works | Typical quality | Dedicated page |
| YouTube | Videos and Shorts | Often 360p with sound | {{link:youtube}} |
| TikTok | Videos without the TikTok watermark | 540p to 1080p | {{link:tiktok}} |
| Instagram | Public Reels and video posts | 720p to 1080p | {{link:instagram}} |
| Facebook | Public videos, Reels and Watch | 720p to 1080p | {{link:facebook}} |
| Snapchat | Spotlight and public shared snaps | As uploaded, vertical | {{link:snapchat}} |
| Threads | Public video and single-photo posts | As uploaded | {{link:threads}} |
## What downsocial does not do
- It does not open private or friends-only posts from a link.
- It does not raise the resolution of a low-quality upload.
- It does not download whole channels, profiles or playlists in one go.
- It does not remove a logo that the creator edited into the video.
## Where the file is saved
- **iPhone and iPad:** Safari saves to Files, then Downloads. Open the file, tap Share and choose Save Video to move it to Photos.
- **Android:** the file goes to Downloads and normally appears in Gallery.
- **Windows, Mac and Chromebook:** look in the browser's Downloads folder.`,
  },
  pages: {
    features: {
      title: 'Features: Six Platforms, MP4 and MP3 | downsocial',
      desc: 'See what downsocial supports on YouTube, TikTok, Instagram, Facebook, Snapchat and Threads: formats, real quality limits, MP3 bitrates and what it cannot do.',
      h1: 'downsocial Features and Limits',
      intro: 'A plain list of what the all-in-one downloader does on each platform, including the limits most sites leave out.',
      body: `
## Platform support
| Platform | Video | MP3 | Photo |
| YouTube | Videos, Shorts | Yes | No |
| TikTok | Videos, no TikTok watermark | Yes | Not reliable |
| Instagram | Reels, video posts | Yes, if the clip has sound | Not reliable |
| Facebook | Videos, Reels, Watch | Yes | No |
| Snapchat | Spotlight, public snaps | Yes | No |
| Threads | Video posts | Yes, if the clip has sound | Single photos |
## Output formats
- **Video (HD):** the tallest MP4 with sound that the platform offers.
- **Video (Normal):** the smallest version. Some posts have only one version, so both buttons give the same file.
- **Audio (HQ MP3):** 192 kbps.
- **Audio (Normal MP3):** 128 kbps.
## Site features
- Six interface languages: English, Spanish, Portuguese, German, French and Italian
- Premium, dark and light themes
- Your last three links are suggested from your own browser, not from our server
- Works in current versions of Chrome, Safari, Firefox and Edge
## Known limits
YouTube sometimes asks servers to prove they are not a bot, and those videos fail until the check clears. Platforms also change without notice, so a link that worked yesterday can need a fix on our side.`,
    },
    about: {
      title: 'About downsocial: Who It Is For and How It Works',
      desc: 'downsocial is an independent, free web tool for saving public social media videos. Learn how it works, what it stores and what it will not do.',
      h1: 'About downsocial',
      intro: 'downsocial is an independent website with one job: turn a public social media link into a file you can keep.',
      body: `
## Why it exists
People save videos for ordinary reasons: a recipe to follow offline, a lecture for a flight, a copy of their own post before an account is closed. Doing that across six networks usually means six different websites. downsocial puts them behind one box.
## How it works
You paste a link. The server checks that it belongs to a supported platform, reads the public post and returns the available versions. When you tap a button, the file is streamed through the server to your browser. MP3 files are converted during that stream.
## The family of tools
There is one main site and a dedicated tool for each network: {{link:youtube}}, {{link:tiktok}}, {{link:instagram}}, {{link:facebook}}, {{link:snapchat}} and {{link:threads}}. All of them share the same engine and the same support desk.
## What we promise
- We publish real limits, such as MP3 at 192 kbps and no upscaling.
- We never ask for a social media password.
- We add nothing to your file.
## Independence
downsocial is not affiliated with Google, ByteDance, Meta or Snap. Platform names are used only to say which links are supported.`,
    },
    privacy: {
      title: 'Privacy Policy | downsocial',
      desc: 'What downsocial processes when you paste a link: temporary link results, technical logs and settings kept in your own browser. No accounts and no stored videos.',
      h1: 'Privacy Policy',
      intro: 'This policy covers the main downsocial site and its all-in-one downloader. Each dedicated tool has its own policy with details for that platform.',
      body: `
## In short
There are no accounts, no social media logins and no stored videos. A link you paste is used to prepare your download.
## What reaches our server
- **The link you paste.** The result is held in memory for about two minutes so repeated requests are faster.
- **Your IP address.** It is used to apply per-minute limits that stop abuse.
- **Technical logs.** Our server and hosting provider keep operational logs, which can include the requested link, time and errors. We use them to fix problems.
## What stays in your browser
Your theme and your last three pasted links are saved in local storage. Clearing site data in your browser removes them.
## Other companies involved
- Google Fonts and Cloudflare deliver fonts and icons and can see your IP address.
- Video previews may load straight from the platform the post came from.
- Vercel hosts the pages and Render hosts the download server.
## Children
The site is not directed at children under 13.
## Your choices
You can ask what we hold about you, or ask for its removal, at [${EMAIL}](mailto:${EMAIL}).`,
    },
    terms: {
      title: 'Terms of Use | downsocial',
      desc: 'The rules for using the downsocial all-in-one downloader: personal use, respect for copyright, public links only and no automated bulk downloading.',
      h1: 'Terms of Use',
      intro: 'Using the main downsocial site means you accept the terms below.',
      body: `
## What you may do
You may use the tool to save public videos that you own, or that you have the right to keep, for personal use.
## What you may not do
- Re-upload, sell or publish someone else's video without permission
- Try to reach private or restricted posts that you are not allowed to view
- Run bots, bulk jobs or resale services on top of the site
- Attack, overload or probe the servers
## Rules of each platform
YouTube, TikTok, Instagram, Facebook, Snapchat and Threads each have their own terms, and some restrict downloading. Following them, and the copyright law of your country, is your responsibility.
## Availability
The service is free and comes without a guarantee. A platform can change at any time and break downloads until we update the tool.
## Liability
To the extent the law allows, downsocial is not liable for losses that come from using the site or from how you use a downloaded file.
## Rights holders
To have a link blocked in our tools, use the [contact page](contact.html).`,
    },
  },
};

/* ------------------------------------------------------------- UNIVERSAL */
T.universal = {
  name: 'Universal', color: '#38bdf8', icon: 'fas fa-globe', label: 'Universal Downloader',
  home: {
    notif: ['Automatic link detection', 'Short links and share links are followed to the real post before the download starts.'],
    faq: [
      ['What is a universal video downloader?', 'It is a downloader with one box for several networks. This one accepts YouTube, TikTok, Instagram, Facebook, Snapchat and Threads links and detects the platform automatically.'],
      ['How is this different from the main downsocial page?', 'It uses the same engine. This page focuses on unknown, shortened and shared links. The main page explains all of the tools.'],
      ['Does it accept shortened links?', 'Yes. Links such as vm.tiktok.com, vt.tiktok.com, fb.watch and youtu.be are followed to the real post automatically.'],
      ['What happens with an unsupported website?', 'The request is refused with an error. Only the six supported platforms are allowed, which also protects the server from misuse.'],
      ['Can I paste several links at once?', 'No. Paste one link, wait for the buttons, then paste the next one.'],
      ['Why do HD and Normal sometimes give the same file?', 'Some posts exist in only one version. In that case both buttons point to it.'],
      ['Do I need to remove tracking text from the link?', 'No. Extra parts such as ?igsh= or ?si= can stay. The tool reads the post address itself.'],
    ],
    article: `
## Link types you can paste
| You received | It belongs to | What the tool does |
| \`vm.tiktok.com/...\` | TikTok | Follows the redirect to the video |
| \`youtu.be/...\` | YouTube | Reads the video ID |
| \`fb.watch/...\` | Facebook | Opens the public Watch video |
| \`instagram.com/reel/...\` | Instagram | Reads the public Reel |
| \`snapchat.com/spotlight/...\` | Snapchat | Reads the public Spotlight page |
| \`threads.net/@name/post/...\` | Threads | Finds that exact post on the page |
## When a dedicated tool is the better choice
Use a dedicated page when a download fails and you want to know why. Each one explains the errors, limits and link types of a single network: {{link:youtube}}, {{link:tiktok}}, {{link:instagram}}, {{link:facebook}}, {{link:snapchat}} and {{link:threads}}.
## How to tell where a short link goes
Paste it here and read the title in the result card. It is the title of the real post, so you can confirm the video before saving it.`,
  },
  pages: {
    features: {
      title: 'Universal Downloader Features: Link Detection | downsocial',
      desc: 'How the universal downloader detects platforms, follows short links, blocks unsupported sites and gives the same four download buttons for every network.',
      h1: 'Universal Downloader Features',
      intro: 'This tool is about the link itself: recognising it, expanding it safely and finding the media behind it.',
      body: `
## Link detection
The address decides the route. Threads and Snapchat posts are read directly from their public pages. The other platforms go through a general extractor. If the first attempt fails, a second method is tried automatically.
## Safe redirects
Shortened links are expanded on the server. Every hop is checked against a list of supported platforms, so a link that leads somewhere else is stopped.
## Results
| Button | File | When it appears |
| Video (HD) | Tallest MP4 with sound | Video posts |
| Video (Normal) | Smallest MP4 | Video posts |
| Audio (HQ MP3) | 192 kbps | Video posts |
| Audio (Normal MP3) | 128 kbps | Video posts |
| Download Image | JPG | Threads photo posts |
## Speed
A normal request takes a few seconds. YouTube can take much longer because several methods may be tried before one works.`,
    },
    'how-it-works': {
      title: 'How the Universal Downloader Works, Step by Step',
      desc: 'Follow one link from paste to saved file: platform detection, redirect checks, format selection, streaming and MP3 conversion explained in plain language.',
      h1: 'How the Universal Downloader Works',
      intro: 'This is the path a link takes between the moment you paste it and the moment a file lands on your device.',
      body: `
## 1. You paste a link
Your browser sends the link to the download server. It also remembers the link locally, so you can pick it again later.
## 2. The server identifies the platform
Short links are expanded first. If the final address is not one of the six supported platforms, the process ends with an error.
## 3. The public post is read
The server looks at the post the way a visitor without an account would. If a login is required, there is nothing for it to read.
## 4. Versions are sorted
Versions that contain both picture and sound are ranked by height. The tallest becomes HD and the smallest becomes Normal. Silent versions are used only when nothing else exists.
## 5. You choose a button
The file is streamed through the server to your browser in pieces. It is not saved on the server.
## 6. MP3 is converted on the way
If you pick audio, the soundtrack is converted to MP3 while it is being sent. That is why an MP3 can start a little slower than a video.
## Why a step can fail
- **Step 2:** the link is not from a supported platform.
- **Step 3:** the post is private, deleted, expired or limited by region or age.
- **Step 5:** the media address expired. Paste the link again to get a fresh one.
- **Step 6:** the video has no audio track.`,
    },
    about: {
      title: 'About the Universal Video Downloader | downsocial',
      desc: 'Why downsocial built a universal downloader for shortened and shared links, who it helps and how it relates to the dedicated platform tools.',
      h1: 'About the Universal Downloader',
      intro: 'It began with a simple annoyance: a link arrives in a chat and nobody knows which app it belongs to.',
      body: `
## The problem it solves
Share buttons create short addresses that hide the destination. A single-platform downloader rejects them, and the user has to open the link just to find out where it goes. The universal tool does that step itself.
## Who uses it
- People who save clips sent to them in group chats
- Teachers and social media managers who collect examples from several networks
- Anyone who wants one bookmark instead of six
## How it fits with the other tools
The engine is shared with every downsocial tool. The dedicated pages go deeper into one platform. This one stays neutral.
## Independent project
No platform sponsors, endorses or runs this tool.`,
    },
    privacy: {
      title: 'Universal Downloader Privacy Policy | downsocial',
      desc: 'How the universal downloader handles links from any platform, including short links that are expanded on our server, plus logs and browser storage.',
      h1: 'Universal Downloader Privacy Policy',
      intro: 'Links from many sources pass through this tool, so this policy concentrates on the link itself.',
      body: `
## Expanding short links
When you paste a short link, our server opens it, not your device. The platform sees a request from our server at that stage.
## Tracking codes inside links
Share links can contain codes that identify who shared them. We do not read or use those codes. If you prefer, delete everything after the question mark before you paste. YouTube links in the \`watch?v=\` form are the exception, because the video ID comes after it.
## How long a link is kept
The result for a link stays in memory for about two minutes. Links can also appear in operational logs together with the time and any error, and we use those logs for troubleshooting.
## Request limits
Your IP address is counted for a short time to enforce a per-minute limit.
## On your device
The last three links and your theme are kept in your browser's local storage. We cannot read them from the server.
## Files
Videos, photos and MP3 files pass through the server and are not saved there.
## Questions
Email [${EMAIL}](mailto:${EMAIL}).`,
    },
    terms: {
      title: 'Universal Downloader Terms of Use | downsocial',
      desc: 'Terms for the universal video downloader: check where a link leads, follow the rules of the source platform and use the tool only for content you may save.',
      h1: 'Universal Downloader Terms of Use',
      intro: 'One box accepts links from six platforms, and different rules can apply to each of them.',
      body: `
## Know what you are saving
A short link hides its destination. Check the title in the result card before you download. You are responsible for the file you choose to save.
## The source platform's rules apply
The terms of the network that hosts the post still apply to you, even when the link reached you through another app.
## Permission
Being sent a link is not the same as being given permission to copy the video. For anything beyond personal viewing, ask the creator.
## Fair use of the service
Send one link at a time. Scripts, link lists and automated requests are not allowed and may be blocked.
## No warranty
Link formats change often. We do not promise that every link type will always work, and we accept no liability for failed downloads to the extent the law allows.`,
    },
  },
};

/* ---------------------------------------------------------------- TIKTOK */
T.tiktok = {
  name: 'TikTok', color: '#25F4EE', icon: 'fab fa-tiktok', label: 'TikTok Downloader',
  legal: 'TikTok is a trademark of ByteDance Ltd. downsocial is not affiliated with ByteDance Ltd.',
  home: {
    notif: ['TikTok without watermark', 'Paste a TikTok share link to save the clean video or its sound.'],
    faq: [
      ['How do I download a TikTok video without the watermark?', 'In TikTok, tap Share, then Copy Link. Paste the link into the box on this page, tap Download Video and choose Video (HD). The MP4 has no moving TikTok logo.'],
      ['Why does the TikTok app add a watermark but this tool does not?', 'The app stamps its logo on files saved with Save Video. This tool reads the version TikTok plays on its web page, which has no stamp.'],
      ['Can I download a TikTok when Save Video is turned off?', 'Often yes, if the video is public and plays on the web. Please respect the choice: a creator who turned saving off probably does not want copies shared.'],
      ['Which TikTok links work?', 'Links in the form tiktok.com/@name/video/..., and the short share links vm.tiktok.com and vt.tiktok.com.'],
      ['Can I download TikTok photo slideshows?', 'Not reliably. The tool is built for videos. A photo post may fail or return only its sound.'],
      ['How do I save only a TikTok sound?', 'Paste the link of a video that uses the sound and choose Audio (HQ MP3) for 192 kbps or Audio (Normal MP3) for 128 kbps.'],
      ['Why is there no preview for TikTok videos?', 'TikTok blocks its video files from playing on other websites. The download buttons still work because the file goes through our server.'],
      ['Does the creator get a notification?', 'We send nothing to the creator, and you are not logged in to TikTok when you use this page.'],
      ['Can I post a downloaded TikTok on another app?', 'Only if it is your own video or you have permission. The creator owns the video, and the music may have a separate owner.'],
    ],
    article: `
## TikTok link formats
| Link | Where it comes from | Supported |
| \`vm.tiktok.com/...\` | Share button in the app | Yes |
| \`vt.tiktok.com/...\` | Share button in some regions | Yes |
| \`tiktok.com/@name/video/...\` | Browser address bar | Yes |
| \`tiktok.com/@name/photo/...\` | Photo slideshow | Not reliable |
| \`tiktok.com/@name\` | Profile page | No, open one video first |
## What happens to the watermark
There are two kinds of marks on a TikTok. The first is the logo the app adds when you save a video. It is not in the file you get here. The second is anything the creator put in while editing, such as captions, stickers or a CapCut ending. That is part of the picture and stays.
## Saving your own TikToks
This is a practical way to back up your posts without the logo, for example before you publish the same clip as a Reel or a Short. The caption and hashtags are not part of the video file, so copy those separately.
## If a TikTok will not download
- **The account is private.** Test the link in a private browser window.
- **The video is limited by region or age.** Our server may not be allowed to see it.
- **The link opens a profile or a sound page.** Open one video and copy its own link.
- **It worked before and fails now.** TikTok media addresses expire, so paste the link again.`,
  },
  pages: {
    features: {
      title: 'TikTok Downloader Features: No Watermark, MP3 | downsocial',
      desc: 'What the TikTok downloader supports: clean video without the TikTok logo, vm and vt short links, MP3 sound at 192 kbps, real resolutions and known limits.',
      h1: 'TikTok Downloader Features',
      intro: 'Everything here is specific to TikTok: its short links, its watermark, its sounds and its quirks.',
      body: `
## Clean video files
The tool picks from the versions TikTok uses for web playback. In our test of a public clip there were ten versions between 540p and 720p, and none was the watermarked kind.
## Two sizes
- **HD** is the tallest version, best for editing or viewing on a large screen.
- **Normal** is the smallest version, handy for sending in a chat.
Some HD files use the H.265 codec. If an old player shows a black picture, choose Normal or open the file in VLC.
## Sounds
Choose HQ for 192 kbps or Normal for 128 kbps. TikTok compresses audio on upload, so a higher number would only make the file bigger.
## Not included
| Request | Status |
| Photo slideshows | Not reliable |
| Private accounts | Not possible |
| All videos of a profile | Not offered |
| LIVE streams | Not supported |
| Removing captions or stickers | Not possible |
## No in-page preview
TikTok does not let other sites play its files, so you will see a "TikTok Video Ready" note instead of a player.`,
    },
    about: {
      title: 'About the TikTok Video Downloader | downsocial',
      desc: 'Why this TikTok downloader exists, how it saves clips without the moving logo and what respect for creators means when you reuse a video.',
      h1: 'About the TikTok Downloader',
      intro: 'This tool saves one public TikTok at a time, without the logo that jumps from corner to corner.',
      body: `
## Made for people who edit and archive
A bouncing watermark covers faces and captions, and it ruins a clip you want to keep in your own archive. Creators who post the same video on several networks need a clean copy of their own work. That is the main use we had in mind.
## No trick behind the clean file
Some tools blur or crop the logo out. This one does not touch the picture. It downloads a version that never had the stamp.
## A clean copy still has an owner
Without the username on screen it is easy to lose track of who made a video. If you share something with permission, credit the creator by name.
## Who runs it
downsocial is an independent project and is not connected to TikTok or ByteDance. There are sister tools for [other networks]({{hub}}).`,
    },
    privacy: {
      title: 'TikTok Downloader Privacy Policy | downsocial',
      desc: 'What happens to a TikTok link you paste here, whether TikTok can see you, what our server logs and what stays in your own browser.',
      h1: 'TikTok Downloader Privacy Policy',
      intro: 'You never sign in to TikTok on this page, and we never ask for your TikTok username.',
      body: `
## Can TikTok see that you downloaded a video?
The request for the video comes from our server. Your browser does load a small TikTok icon from tiktok.com when a result appears, so TikTok can see your IP address for that icon, but not which video you saved from us.
## vm.tiktok.com links
A short share link can be tied to the account that created it. We follow it to find the video and do nothing else with it.
## Cookies from TikTok
TikTok gives our server temporary session cookies that are needed to fetch the file. They belong to the server, not to you.
## Our records
The TikTok link and any error can appear in operational logs. The result stays in memory for around two minutes. Your IP address is used for request limits.
## Your browser's records
Recent links and your theme are stored locally on your device until you clear them.
## No library of videos
We keep no copies of TikTok videos or sounds.
## Contact
Privacy requests go to [${EMAIL}](mailto:${EMAIL}).`,
    },
    terms: {
      title: 'TikTok Downloader Terms of Use | downsocial',
      desc: 'Rules for saving TikTok videos with this tool: public clips only, creator permission before reposting, and care with licensed music.',
      h1: 'TikTok Downloader Terms of Use',
      intro: 'A TikTok video usually has two owners: the person who filmed it and the owner of the music.',
      body: `
## Removing the logo does not remove the rights
A file without a watermark is still the creator's work. Do not present it as yours.
## Reposting
You need the creator's permission before you publish their clip on another account or app. Duets and stitches made inside TikTok do not give you that permission elsewhere.
## Music
Songs on TikTok are licensed for use on TikTok. That licence does not cover an MP3 you take out of a clip. Do not use it in your own published videos or in anything commercial.
## Creators' settings
Private accounts are off limits. When a creator has turned downloads off, use the tool only for your own clips or with their agreement.
## Limits on use
Bulk saving of profiles and automated access are forbidden.
## Service changes
TikTok changes its site often. Downloads may stop working for a while, and the tool is offered without any guarantee.`,
    },
  },
};

/* --------------------------------------------------------------- YOUTUBE */
T.youtube = {
  name: 'YouTube', color: '#ff0000', icon: 'fab fa-youtube', label: 'YouTube Downloader',
  legal: 'YouTube is a trademark of Google LLC. downsocial is not affiliated with Google LLC.',
  home: {
    notif: ['YouTube videos and Shorts', 'Paste a watch, Shorts or youtu.be link to get MP4 or MP3.'],
    faq: [
      ['How do I download a YouTube video?', 'Copy the link from YouTube with Share, then Copy link. Paste it into the box on this page, tap Download Video and choose a video or MP3 button.'],
      ['What quality are the YouTube downloads?', 'Often 360p. YouTube stores 1080p and 4K as separate silent video and audio streams, and this tool delivers the version that already has both.'],
      ['Can I download YouTube videos in 1080p or 4K here?', 'Usually not. For your own uploads, YouTube Studio lets you download your videos, and YouTube Premium offers official offline viewing.'],
      ['Can I download YouTube Shorts?', 'Yes. Paste a youtube.com/shorts link or the share link from the app.'],
      ['What does "Sign in to confirm you are not a bot" mean?', 'YouTube sometimes blocks requests from servers and asks for a sign-in. The video itself is fine. Wait a while and try again, or try another video.'],
      ['Can I download a whole playlist?', 'No. Only the single video in the link is prepared.'],
      ['What is the MP3 quality?', 'HQ is 192 kbps and Normal is 128 kbps.'],
      ['Why does YouTube take longer than other sites?', 'YouTube checks servers more strictly, so the tool may try several methods. It can take up to a minute before you see a result.'],
      ['Is it allowed to download YouTube videos?', "YouTube's terms generally do not allow downloading unless YouTube shows a download button or you have permission. Copyright law applies too. Use the tool for your own videos, or for content whose licence or owner allows it."],
    ],
    article: `
## YouTube links that work
| Link | Example | Notes |
| Watch page | \`youtube.com/watch?v=...\` | Standard videos |
| Share link | \`youtu.be/...\` | A timestamp at the end is ignored |
| Shorts | \`youtube.com/shorts/...\` | Saved in vertical format |
| Playlist item | \`watch?v=...&list=...\` | Only that one video |
| Channel page | \`youtube.com/@name\` | Not supported |
## Why other sites promise 4K
Above 360p, YouTube normally sends picture and sound separately. A site has to download both and join them, which takes a powerful server. This tool does not join them, so it does not advertise 1080p or 4K. If you need the highest quality of your own video, use the original file or YouTube Studio.
## Good uses for the MP3 button
- Listening to a recorded class or conference talk on the way to work
- Pulling the audio from your own upload to edit a podcast
- Saving Creative Commons music, with credit to the author
## When a YouTube link fails
- **Bot check:** YouTube is refusing our server for the moment. Try later.
- **Members-only, private or age-restricted video:** an account is required, so it cannot be fetched.
- **Live stream:** wait until it has ended and the recording is published.
- **Premiere:** it cannot be saved before it has aired.`,
  },
  pages: {
    features: {
      title: 'YouTube Downloader Features and Real Quality | downsocial',
      desc: 'What the YouTube downloader can and cannot do: watch links, Shorts, 192 kbps MP3, why many files are 360p and why some videos trigger a bot check.',
      h1: 'YouTube Downloader Features',
      intro: 'YouTube is the hardest platform to support, so this page is precise about what you can expect.',
      body: `
## Supported
- Public videos and Shorts
- MP4 files with the sound included
- MP3 at 192 or 128 kbps
- Links copied from a playlist, for the current video only
## Quality explained
| What you see on YouTube | How YouTube stores it | What you get here |
| 360p | Picture and sound in one file | Yes |
| 720p and 1080p | Separate picture and sound | Usually not |
| 1440p and 4K | Separate picture and sound | No |
| Audio only | Separate sound file | As MP3 |
## Complete files
YouTube sometimes hands out links that stop after the first megabyte. The tool tests a link before offering it, so you do not end up with half a video.
## Bot checks
Some videos fail with a sign-in message even though you can watch them. YouTube decides this based on where the request comes from. Trying again later often helps.
## Not supported
Subtitles, thumbnails, channel downloads, comments, live streams in progress and members-only videos.`,
    },
    about: {
      title: 'About the YouTube Video Downloader | downsocial',
      desc: 'What this YouTube tool is meant for, why it does not promise 4K and which official options YouTube offers for offline viewing.',
      h1: 'About the YouTube Downloader',
      intro: 'A small tool for simple needs: one video or one Short, saved as a file that plays on any device.',
      body: `
## What it is good at
Lectures, tutorials, interviews and your own older uploads are where it helps most. A 360p file is small, starts instantly and is perfectly readable on a phone. For listening, the MP3 button is usually all you need.
## What we decided not to claim
Many pages advertise 4K for every video. We tested what our server really receives and wrote that down instead. If the result improves, the numbers on this site will change with it.
## Official alternatives
- **YouTube Premium** offers offline viewing inside the app.
- **YouTube Studio** lets you download your own uploads.
- **The creator** may offer the original file if you ask.
If one of these fits, use it first.
## Not part of Google
downsocial is independent. Google and YouTube do not run, sponsor or approve this tool.`,
    },
    privacy: {
      title: 'YouTube Downloader Privacy Policy | downsocial',
      desc: 'How YouTube links are processed here, what Google can see when a preview plays, and which technical data our server keeps for troubleshooting.',
      h1: 'YouTube Downloader Privacy Policy',
      intro: 'This page works without a Google account. Your watch history and recommendations are not involved.',
      body: `
## The preview player
When a result appears, your browser may load the preview directly from Google's video servers. Google can then see your IP address, as it would when you watch on YouTube. The download itself goes through our server.
## The server may use its own sign-in or proxy
To pass YouTube's checks, our server may use its own session or a proxy provider for YouTube requests. Your identity is never part of that request.
## What we log
Failed YouTube requests are common, so our logs record the link, the method tried and the error message. This is how we find out what broke.
## Temporary data
The result of a link is kept in memory for roughly two minutes. IP addresses are counted for request limits.
## Local data
Your three latest links and your display settings are saved in your own browser.
## Media files
Neither videos nor MP3 files are kept after the transfer ends.
## Ask us
Write to [${EMAIL}](mailto:${EMAIL}).`,
    },
    terms: {
      title: 'YouTube Downloader Terms of Use | downsocial',
      desc: 'When you may use the YouTube downloader: your own uploads, Creative Commons videos and content you have permission to save. Read the full terms.',
      h1: 'YouTube Downloader Terms of Use',
      intro: "YouTube's own terms are stricter than most, so please read this before you save anything.",
      body: `
## Content you may save
- Videos you uploaded yourself
- Videos under a Creative Commons licence, following its conditions
- Videos whose owner has given you permission
- Works in the public domain
## YouTube's terms
YouTube generally prohibits downloading unless it provides a download button or you have written permission. You agree that you are responsible for complying with those terms.
## Music and films
Do not use the MP3 or video buttons to copy commercial music, films or TV shows. Buy or stream them from a licensed service.
## Monetised creators
Views and ads pay for many channels. Watching on YouTube supports the creator, while a downloaded copy does not.
## Technical rules
No automated requests, no channel copying and no attempts to get around our limits.
## No guarantee
YouTube may block our server at any time. We do not guarantee that a certain video or quality will be available.`,
    },
  },
};

/* -------------------------------------------------------------- SNAPCHAT */
T.snapchat = {
  name: 'Snapchat', color: '#FFFC00', icon: 'fab fa-snapchat-ghost', label: 'Snapchat Downloader',
  legal: 'Snapchat is a trademark of Snap Inc. downsocial is not affiliated with Snap Inc.',
  home: {
    notif: ['Snapchat Spotlight', 'Paste a public Spotlight link to save the video or its sound.'],
    faq: [
      ['How do I download a Snapchat Spotlight video?', 'Open the Spotlight, tap the share arrow and copy the link. Paste it into the box on this page, tap Download Video and choose Video (HD).'],
      ['Can I save private Snaps or chat Snaps?', 'No. They are not published on the web, so there is nothing to download. Avoid any site that asks for your Snapchat password to do this.'],
      ['Can I download Snapchat Stories?', 'Only when the Story is public and has a share link that opens in a browser. Friends-only Stories do not work, and public ones disappear after they expire.'],
      ['Will the person know I saved their Spotlight?', 'We send no notification, and you are not logged in to Snapchat on this page. The screenshot alerts you know from the app relate to Snaps viewed inside the app.'],
      ['What quality are Snapchat downloads?', 'The size Snapchat publishes on the web page, in vertical format. Nothing is upscaled.'],
      ['Which Snapchat links work?', 'Public links such as snapchat.com/spotlight/... and share links that lead to a public video page.'],
      ['Does the video have a Snapchat watermark?', 'We add nothing to it. If the published video shows a logo or username, that is part of the original picture.'],
      ['How do I back up my own Snaps?', 'Use Memories in the Snapchat app, or request a copy of your data in the account settings. That covers Snaps that were never public.'],
    ],
    article: `
## Public or private: what can be saved
| Snapchat content | Public web page | Can be saved here |
| Spotlight video | Yes | Yes |
| Public Story with a share link | Yes, until it expires | Usually |
| Friends-only Story | No | No |
| Snap or video in a chat | No | No |
| Memories | No | No, export them from the app |
## How to copy a Spotlight link
Open Spotlight in the app and find the video. Tap the share arrow at the side, then choose Copy Link. On a computer, open the video on snapchat.com and copy the address bar.
## A quick test
Paste the link into a private browser window. If the video plays without the app and without an account, this tool should be able to read it as well.
## If it does not work
- The creator deleted the video or changed who can see it.
- The Story has expired.
- The link opens a profile and not a single video.
- The page is only available in some countries.`,
  },
  pages: {
    features: {
      title: 'Snapchat Downloader Features: Spotlight & MP3 | downsocial',
      desc: 'Features of the Snapchat downloader: public Spotlight videos in vertical MP4, sound as MP3, no login, and a clear list of Snaps that cannot be saved.',
      h1: 'Snapchat Downloader Features',
      intro: 'Most of Snapchat is private by design. These features cover the small part that is published openly on the web.',
      body: `
## Reads the public Spotlight page
General download libraries often get blocked by Snapchat. This tool looks at the public page itself and takes the video address the page uses, which has proved more dependable.
## Vertical video, untouched
Spotlight clips are made for a phone screen. The file keeps those proportions. On a computer you will see black bars at the sides, which come from the player and not the file.
## MP3 buttons
Both audio buttons work on any clip with sound: 192 kbps for HQ and 128 kbps for Normal.
## Account safety
- No Snapchat username or password
- No browser extension
- No access to your friends list or chats
## Outside the scope
Chat Snaps, private Stories, Memories, Bitmoji, lenses and Snap Map content are not supported and will not be added.`,
    },
    about: {
      title: 'About the Snapchat Spotlight Downloader | downsocial',
      desc: 'Why this Snapchat tool is limited to public Spotlight videos and how it respects the private nature of Snaps, chats and friends-only Stories.',
      h1: 'About the Snapchat Downloader',
      intro: 'Snapchat became popular because messages disappear. This tool is built around that idea, not against it.',
      body: `
## Public only, on purpose
Spotlight is different from the rest of Snapchat. Creators submit videos there to be seen by everyone, and each one has a page on the open web. That is the only area this tool works with.
## What we refuse to build
We will not offer ways to open private Snaps, view Stories secretly or get around screenshot alerts. Requests for those features are declined.
## Typical uses
- Creators saving a copy of their own Spotlight submissions
- Editors who were given permission to use a clip
- Viewers keeping a how-to video for offline use
## No link to Snap Inc.
The ghost logo and the name Snapchat belong to Snap Inc. downsocial is a separate, independent project.`,
    },
    privacy: {
      title: 'Snapchat Downloader Privacy Policy | downsocial',
      desc: 'No Snapchat login, no access to friends or chats. Read what our server handles when you paste a public Spotlight link and what it never sees.',
      h1: 'Snapchat Downloader Privacy Policy',
      intro: 'This tool has no connection to your Snapchat account, so it cannot see your friends, chats, Snaps, location or Memories.',
      body: `
## What the creator sees
Nothing from us. Our server opens the public page like any other visitor, and no name is attached to that visit.
## What Snap can see
If the preview plays in your browser, it may load from Snapchat's media servers, which then receive your IP address. The saved file comes through our server.
## Beware of look-alikes
We will never ask for a Snapchat password, a verification code or a "Snap score check". A page that does so under our name is not ours. Please report it to us.
## Data we process
- The public link, held with its result for about two minutes
- Your IP address, for request limits
- Operational logs that can contain the link and an error message
## Data on your phone or computer
The theme and three recent links live in browser storage. On a shared device, clear the site data when you are done.
## Contact
[${EMAIL}](mailto:${EMAIL})`,
    },
    terms: {
      title: 'Snapchat Downloader Terms of Use | downsocial',
      desc: 'Use the Snapchat downloader for public Spotlight videos only. Never use a saved clip to embarrass, harass or impersonate the person in it.',
      h1: 'Snapchat Downloader Terms of Use',
      intro: 'People often appear in Spotlight clips as themselves, so these terms put the person in the video first.',
      body: `
## Respect the people in the clip
You may not use saved videos to harass, shame, threaten or impersonate anyone. Do not save or share clips of minors in a way that could harm them.
## Stay with public content
Do not submit links to content that was shared with you privately, and do not try to reach restricted Stories through this tool.
## Ownership
Spotlight videos belong to the people who made them. Ask before you publish a clip somewhere else, even if it has gone viral.
## If the creator deletes the video
Deleting a Spotlight is a clear signal. We ask you to delete your copy as well, unless you have a good legal reason to keep it.
## Using the service
Personal, manual use is fine. Scripts and mass collection are not. We may block abusive addresses.
## Reliability
Snapchat can change its public pages without warning. The tool is provided as it is, without a promise that it will always work.`,
    },
  },
};

/* --------------------------------------------------------------- THREADS */
T.threads = {
  name: 'Threads', color: '#a1a1aa', icon: 'fa-brands fa-threads', label: 'Threads Downloader',
  legal: 'Threads is a trademark of Meta Platforms, Inc. downsocial is not affiliated with Meta.',
  home: {
    notif: ['Threads videos and photos', 'Paste the link of a public Threads post to save its video or photo.'],
    faq: [
      ['How do I download a video from Threads?', 'Tap the share icon under the post and choose Copy link. Paste it into the box on this page, tap Download Video and choose Video (HD).'],
      ['Can I save photos from Threads?', 'Yes, for posts with a photo. The page shows one Download Image button and saves a JPG.'],
      ['Do threads.com and threads.net links both work?', 'Yes. Threads has used both addresses and the tool accepts either one.'],
      ['Can I download every photo in a carousel?', 'Not in one step. The tool gives you a single item from the post.'],
      ['Do I need an Instagram account?', 'No. You do not need an Instagram or Threads account to save media from a public post.'],
      ['Can I download from a private Threads profile?', 'No. If a post is visible only to approved followers, the tool cannot read it.'],
      ['How do I save a video that is in a reply?', 'Tap the reply so that it opens as its own page, then copy that link.'],
      ['Can I turn a Threads video into MP3?', 'Yes, if the video has sound. HQ is 192 kbps and Normal is 128 kbps. A silent clip gives a "no audio track" message.'],
      ['Does it save the text of the post?', 'No. It saves the media only. Copy the text separately if you need it.'],
    ],
    article: `
## Threads links and what you get
| Post type | Result |
| Text only | Nothing to download |
| One video | MP4 and MP3 buttons |
| One photo | JPG image button |
| Several photos or videos | One item from the post |
| GIF from a library | Usually not available |
| Reply with a video | Works with the reply's own link |
## Copying the right link
Threads is built around conversations, so it is easy to copy the wrong address. Tap the post first so that it opens on its own. Then use the share icon and choose Copy link. The address should contain \`/post/\` followed by a short code.
## Threads and Instagram are separate here
A video that was shared to both apps exists twice. If the Threads version fails, find the Instagram version and use the {{link:instagram}} tool.
## If a post does not load
- Open the link in a private window. A login screen means that it is not public.
- Check that the link goes to a post and not to a profile such as \`threads.net/@name\`.
- Try again after a few minutes. Meta limits how often servers may open pages.`,
  },
  pages: {
    features: {
      title: 'Threads Downloader Features: Video, Photo, MP3 | downsocial',
      desc: 'How the Threads downloader finds the right post in a conversation, saves video or photo, handles threads.net and threads.com links, and where it stops.',
      h1: 'Threads Downloader Features',
      intro: 'Threads mixes text, photos, video and replies on one page. These features exist to pull out the one thing you asked for.',
      body: `
## Post matching
The short code in the link is compared with the posts on the page, and only media from the matching post is used. Without that step a downloader can easily return a video from a reply or a suggestion.
## Three ways to read a post
The tool first tries the normal page and then the public embed that websites use. If neither works, it checks whether the same post exists on Instagram.
## File types
| Media | File | Buttons |
| Video | MP4 | HD and Normal |
| Sound of a video | MP3 | 192 and 128 kbps |
| Photo | JPG | One image button |
## Preview
Meta does not always allow its files to play on other sites. When that happens the preview is loaded through our server, so it can take a moment longer.
## Limits
- One media item per link
- No profile downloads
- No polls, text or comments
- No posts from private profiles`,
    },
    about: {
      title: 'About the Threads Video Downloader | downsocial',
      desc: 'The story behind the downsocial Threads tool: a young platform with no save button for media, and a downloader that reads the right post.',
      h1: 'About the Threads Downloader',
      intro: 'Threads makes it easy to save a post inside the app, but that saves a bookmark and not a file.',
      body: `
## The gap we wanted to fill
Useful clips are posted on Threads every day: product demos, sports moments, design tips. Bookmarks vanish when a post is deleted. A file does not.
## What was difficult
A Threads page contains many posts at once, and even sound effects that belong to the site. An early version of our tool once returned one of those sounds in place of the video. The current version identifies the post before it looks for media.
## Who it is for
- People who collect references for work or study
- Creators who want a copy of what they posted
- Anyone who reads Threads without having an account
## Our position
We are not part of Meta, Threads or Instagram. The tool reads public posts only and will not add a login.`,
    },
    privacy: {
      title: 'Threads Downloader Privacy Policy | downsocial',
      desc: 'Your Threads and Instagram accounts stay out of this tool. See how public post links are read, what is logged and when previews go through our server.',
      h1: 'Threads Downloader Privacy Policy',
      intro: 'Threads profiles are linked to Instagram, so people rightly worry about logins. This tool uses neither.',
      body: `
## Your Meta accounts
We do not ask for them, detect them or connect to them. Do not send us login details by email either.
## Reading a post
Our server requests the public page of the post. It may use a session of its own to do so. Meta sees our server at this point and not you.
## Previews
Your browser first tries to show the preview from Meta's servers, which reveals your IP address to Meta. If Meta refuses, the preview comes through our server.
## Usernames in links
A Threads link contains the author's username. The link can therefore appear in our operational logs with that name. We do not build lists of authors or readers.
## Retention
Results are held in memory for about two minutes. Media files are not stored at all.
## In your browser
You can delete saved links and preferences at any time by clearing the data for this site.
## Requests
Send privacy requests to [${EMAIL}](mailto:${EMAIL}).`,
    },
    terms: {
      title: 'Threads Downloader Terms of Use | downsocial',
      desc: 'Terms for saving media from Threads: keep the context, credit the author, use public posts only and do not collect content automatically.',
      h1: 'Threads Downloader Terms of Use',
      intro: 'On Threads, a photo or video is usually part of a conversation. Taking it out of that conversation carries some responsibility.',
      body: `
## Keep the context
Do not use a saved photo or video in a way that changes what the author meant or puts words in their mouth.
## Quoting and research
If you use a post in an article or a study, link to the original and name the author. Check whether an exception for quotation applies in your country. We cannot decide that for you.
## Photos have owners too
The rules are the same for a single photo and for a video. Personal keeping is one thing. Publishing needs permission.
## Meta's terms
Threads is covered by Meta's terms, including limits on automated collection. You agree to follow them.
## Do not automate
One person, one link at a time. Tools that harvest posts through our site will be blocked.
## No assurances
Threads is a young platform and changes quickly. We may have to pause support without notice.`,
    },
  },
};

/* -------------------------------- FACEBOOK (about/privacy/terms kept as is) */
T.facebook = {
  name: 'Facebook', color: '#1877F2', icon: 'fab fa-facebook-f', label: 'Facebook Downloader',
  legal: 'Facebook is a trademark of Meta Platforms, Inc. downsocial is not affiliated with Meta.',
  home: {
    notif: ['Facebook videos and Reels', 'Paste a public Facebook or fb.watch link to save MP4 or MP3.'],
  },
  pages: {
    features: {
      title: 'Facebook Downloader Features: Reels, Watch, MP3 | downsocial',
      desc: 'Facebook downloader features in detail: fb.watch and share links, HD and Normal MP4, 192 kbps MP3, group and Page videos, and what cannot be saved.',
      h1: 'Facebook Downloader Features',
      intro: 'Facebook has more link formats than any other network. Handling all of them is what this tool does best.',
      body: `
## Every public Facebook video link
| Where you found it | Link looks like |
| Watch | \`facebook.com/watch/?v=...\` |
| Reels | \`facebook.com/reel/...\` |
| Share button | \`facebook.com/share/v/...\` or \`/share/r/...\` |
| Short link | \`fb.watch/...\` |
| A Page | \`facebook.com/PageName/videos/...\` |
| A public group | \`facebook.com/groups/.../posts/...\` |
## HD and Normal
Facebook usually keeps two versions of a video. HD is the larger one, often 720p or 1080p. Normal is smaller and suits WhatsApp or a slow connection.
## Audio from long videos
Sermons, council meetings, interviews and concerts are often posted on Facebook as long videos. The MP3 buttons give you the sound at 192 or 128 kbps, which is far smaller than the video.
## Live videos
A broadcast can be saved after it has ended and Facebook has published the recording.
## What it cannot save
- Friends-only posts and private groups. If your own account can watch the video, see the {{link:private}} tool.
- Stories that have expired
- Videos removed for copyright reasons`,
    },
    about: { title: 'About the Facebook Video Downloader | downsocial', desc: 'Learn why downsocial built a downloader only for Facebook, how it turns public links into MP4 or MP3 files, and what it will never ask you for.' },
    privacy: { title: 'Facebook Downloader Privacy Policy | downsocial', desc: 'How the Facebook downloader treats your data: no Facebook login, no saved videos, short-lived link processing and settings kept on your device.' },
    terms: { title: 'Facebook Downloader Terms & Conditions | downsocial', desc: 'Terms for the Facebook downloader: personal use of public videos, respect for creators and copyright, and no scraping or bulk downloading.' },
  },
};

/* ------------------------------- INSTAGRAM (about/privacy/terms kept as is) */
T.instagram = {
  name: 'Instagram', color: '#E1306C', icon: 'fab fa-instagram', label: 'Instagram Downloader',
  legal: 'Instagram is a trademark of Meta Platforms, Inc. downsocial is not affiliated with Meta.',
  home: {
    notif: ['Instagram Reels and videos', 'Paste the link of a public Reel or video post to save MP4 or MP3.'],
    faq: [
      ['How do I download an Instagram Reel?', 'Tap the share icon on the Reel and choose Copy link. Paste it into the box on this page, tap Download Video and choose Video (HD). No login is needed.'],
      ['Can I download Instagram Reels with sound?', 'Yes. The MP4 includes the original sound. If the Reel was posted without audio, the file is silent too.'],
      ['Can I save only the audio of a Reel?', 'Yes. Choose Audio (HQ MP3) for 192 kbps or Audio (Normal MP3) for 128 kbps.'],
      ['Can I download Instagram Stories or Highlights?', 'Usually not. Instagram shows most Stories and Highlights only to logged-in users, and this tool does not log in.'],
      ['Can I download from a private Instagram account?', 'No. A link to a private account cannot be read. If the owner agrees, ask them to send you the file.'],
      ['Does it work with carousel posts?', 'It is built for posts with one video. A post with several photos or videos may fail or give you only one item.'],
      ['What quality will I get?', 'The best version with sound that Instagram serves for that post, commonly 720p or 1080p wide-screen or vertical. Files are never upscaled.'],
      ['Where does the video go on an iPhone?', 'Safari saves it to Files, then Downloads. Open it, tap Share and choose Save Video to see it in Photos.'],
      ['Why does my Instagram link fail?', 'The account may be private, the post may be deleted, or the link may lead to a profile. Instagram also limits servers at busy times, so try again after a few minutes.'],
      ['Is it legal to download Reels?', 'The creator owns the Reel. Saving your own content, or content you have permission to keep, is the safe case. Do not repost or sell the work of others.'],
    ],
    article: `
## Instagram links that work
| Post | Link looks like | Result |
| Reel | \`instagram.com/reel/...\` | Works when the account is public |
| Video post | \`instagram.com/p/...\` | Works when the account is public |
| Share link | \`instagram.com/share/...\` | Followed to the real post |
| Carousel | \`instagram.com/p/...\` | One item, or not available |
| Story or Highlight | \`instagram.com/stories/...\` | Usually needs a login, so it fails |
| Profile | \`instagram.com/name\` | Not supported |
## Copying the link of a Reel
In the app, tap the paper plane icon and then Copy link. On a computer, open the Reel and copy the address bar. The text after the question mark, such as \`igsh=\`, can stay.
## Reel audio and music rights
Instagram licenses music for use inside its own apps. An MP3 you save from a Reel is for private listening. Using the same song in an advert or on another platform needs a licence from its owner.
## Saving your own Reels
You can download your own Reel from Instagram's menu, but licensed music may be removed from that copy. If your account is public, you can compare it with the version from this page.
## Other options when a download fails
- **Instagram's own Save button** keeps the post in your collections. It is a bookmark and not a file.
- **Download your information** in the Meta Accounts Centre exports everything you posted, including Stories.
- **For a video your own account can watch,** see the {{link:private}} tool.`,
  },
  pages: {
    features: {
      title: 'Instagram Downloader Features: Reels & MP3 | downsocial',
      desc: 'What the Instagram downloader handles well (public Reels and video posts with sound, MP3) and what it does not (private accounts, most Stories).',
      h1: 'Instagram Downloader Features',
      intro: 'The tool concentrates on what Instagram shows to visitors without an account: public Reels and video posts.',
      body: `
## Reels and video posts
Portrait, square and landscape videos are all supported and keep their original shape. A test Reel of 39 seconds came out at 720 by 1280 pixels and about 7 MB, with sound.
## Audio
- HQ MP3 at 192 kbps
- Normal MP3 at 128 kbps
- A clear message when a Reel has no sound
## Works without your account
If one way of reading a post fails, the server tries another. None of them involves your Instagram login.
## Support by content type
| Content | Support |
| Public Reels | Yes |
| Public video posts | Yes |
| Carousels | Partial |
| Photos | Not reliable |
| Stories and Highlights | Usually not |
| Live videos | No |
| Private accounts | No |
## Preview that keeps working
Instagram often stops its videos from playing on other websites. The preview then switches to our server automatically.`,
    },
    about: { title: 'About the Instagram Video Downloader | downsocial', desc: 'Meet the downsocial Instagram downloader: what it saves from public Reels and posts, how it works behind the scenes and where its limits are.' },
    privacy: { title: 'Instagram Downloader Privacy Policy | downsocial', desc: 'The Instagram downloader never asks for your username or password. Read how pasted links, IP addresses, logs and browser storage are handled.' },
    terms: { title: 'Instagram Downloader Terms & Conditions | downsocial', desc: 'Terms for the Instagram downloader: public posts only, personal use, copyright of creators, acceptable use and limits of liability.' },
  },
};

/* --------------------------------------------------------------- PRIVATE */
T.private = {
  name: 'Private', color: '#10b981', icon: 'fas fa-user-lock', label: 'Private Downloader',
  home: {
    notif: ['Page source method', 'For videos your own account can already watch. No password is requested.'],
  },
  pages: {},
};

export const tools = T;
