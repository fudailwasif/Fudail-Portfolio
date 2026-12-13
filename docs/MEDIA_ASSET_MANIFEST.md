# Portfolio V2 Media Asset Manifest

Do not use stock imagery or mock product screens as project evidence. Capture assets from the actual applications after removing personal information.

| Asset | Expected files / dimensions | Format and target size | Suggested capture | Placement and privacy |
| --- | --- | --- | --- | --- |
| Zibbo terminal | `public/projects/zibbo-terminal.jpg`, `public/projects/zibbo-terminal-light.png`; supplied captures at 1919 px wide | JPEG/PNG, optimized local assets | Supplied terminal captures with no visible account credentials or private trade history | Zibbo case-study gallery; preserve chart colors and interface detail |
| Zibbo journal | `public/projects/zibbo-journal-640.webp`, `zibbo-journal-960.webp`, `zibbo-journal-1440.webp`; source capture at least 1600 × 1000 | WebP, 250–500 KB largest | Journal and analytics only if implemented and safe to show | Case study gallery; remove personal trading records and any sensitive values |
| Zibbo walkthrough | `public/videos/6.55.08.mp4`; supplied 1920 px screen recording | Browser-compatible MP4 | Supplied terminal walkthrough | Zibbo case-study gallery; no financial account details |
| Raindance editor | `public/projects/raindance-editor-{640,960,1440}.webp`; source capture at least 1600 × 1000 | WebP, 250–500 KB largest | Synthetic editor draft with invented names and placeholder text | Case study gallery; no real recipient data, passcodes, email addresses, photographs, video, or messages |
| Raindance recipient | `public/projects/raindance-recipient-{640,960,1440}.webp`; source capture at least 1600 × 1000 | WebP, 250–500 KB largest | Sanitized published experience with synthetic content | Case study gallery; replace all personal media and copy; exclude real access links |
| Raindance walkthroughs | `public/videos/6.57.44.mp4`, `public/videos/7.03.05.mp4`; supplied screen recordings | Browser-compatible MP4 | Recipient and editor flows supplied by the owner | Raindance case-study gallery; omit private URLs and credentials |
| Updated social preview | `public/share.png`; 1200 × 630 | PNG or WebP, under 350 KB | F/W. identity with project names and existing editorial styling | Open Graph and Twitter cards; no private product data |
| Résumé PDF | `public/Fudail-Wasif-Resume.pdf`; one US Letter or A4 page | Searchable/selectable PDF, ideally under 500 KB | Verified education, projects, skills, and contact details | Desktop/mobile nav and contact area after the approved file is supplied |

**Current status:** Supplied Zibbo and Raindance screenshots and recordings are integrated into their case-study galleries. The refreshed social preview and an approved résumé are not present. The architecture diagrams are rendered as accessible layered HTML from project descriptions.

## Active case-study gallery inventory

The `ProjectMediaGallery` uses the verified `video` and `image` paths in `src/data/projects.js`. All active media remains in one viewport per case study. Recordings are first; screenshots follow. Slides are omitted when their assets are absent.

| Project | Gallery order |
| --- | --- |
| High Grade Inspection | `public/videos/high-grade-inspection.mp4`, then `public/projects/high-grade-{640,960,1440}.webp` |
| Rick Owens | `public/videos/rick-owens.mp4`, then `public/projects/rick-owens-{640,960,1440}.webp` |
| GitScout | `public/videos/gitscout.mp4`, then `public/projects/gitscout-{640,960,1440}.webp` |
| Zibbo Trading Terminal | `public/videos/6.55.08.mp4`, `public/projects/zibbo-terminal.jpg`, `public/projects/zibbo-terminal-light.png` |
| Project Raindance | `public/videos/6.57.44.mp4`, `public/videos/7.03.05.mp4`, `public/projects/raindance-recipient-auth.png`, `raindance-recipient.jpg`, `raindance-editor.jpg`, `raindance-publish.jpg` |

The gallery uses `object-fit: contain` to preserve whole application screens. Videos expose native playback controls, never autoplay, and pause when their slide becomes inactive.
