/* Neo's Construct: all editable content lives in this file.
   To change text, links, the bio facts or the repo cards, edit CONFIG and REPOS below.
   To add a repo: copy one entry in REPOS, then add its screenshot to img/ and a slab in index.html. */
/* ============ CONFIG: edit this block to change the content ============ */
const CONFIG = {
  alias: "Neo",
  realName: "Aarick",                 // shown as "Aarick · alias Neo" in the bio
  location: "Kolkata, India",
  github: "aarick2006-pixel",
  email: "aarick2006@gmail.com",
  instagram: "https://www.instagram.com/aarick.exe/",
  instagramHandle: "@aarick.exe",
  os: "Arch Linux",
  desktop: "KDE Plasma 6 (Wayland)",
  games: "Sekiro, Ghost of Tsushima, Detroit",
};
const REPOS = {
  "pc-cleaner": {
    title: "PC Cleaner",
    kicker: "repo · v1.1.0 · python + pyqt6",
    lede: "Free up disk space on Linux in one click, and see exactly what goes before it does.",
    img: "img/pc-cleaner.png",
    points: [
      "One screen, one button: scan, check, clean.",
      "Every category opens to show each item and its size before anything is deleted.",
      "Knows your package manager, Flatpak, Snap and Steam, including shader caches of uninstalled games.",
      "Before and after report, big file finder, and a daily low-space warning.",
    ],
    rows: [
      ["Distros", "Arch, Debian/Ubuntu/Mint, Fedora, openSUSE, SteamOS, Bazzite"],
      ["Code", "about 2,100 lines of Python"],
      ["Safety", "nothing is deleted during a scan; risky items are off by default"],
    ],
    install: "git clone https://github.com/aarick2006-pixel/pc-cleaner.git && cd pc-cleaner && bash install.sh",
    url: "https://github.com/aarick2006-pixel/pc-cleaner",
  },
  "drop-extract": {
    title: "Drop Extract",
    kicker: "repo · python + pyqt6 + 7-zip",
    lede: "Drop your zips, rars and 7z files in. They queue up and extract one by one, wherever you want.",
    img: "img/drop-extract.png",
    points: [
      "Drag and drop queue for files or whole folders, with its own output folder per archive.",
      "ZIP, RAR, 7Z, TAR, ISO, CAB and everything else 7-Zip reads, including split archives.",
      "Asks for passwords, handles files that already exist, and can trash archives when done.",
      "Dolphin right-click menu on KDE. Follows your light or dark theme and accent colour.",
    ],
    rows: [
      ["Needs", "Linux, Python 3.9+, PyQt6, 7-Zip"],
      ["Code", "about 1,200 lines of Python"],
      ["Why", "extract archives without typing in the terminal"],
    ],
    install: "git clone https://github.com/aarick2006-pixel/drop-extract.git && cd drop-extract && bash install.sh",
    url: "https://github.com/aarick2006-pixel/drop-extract",
  },
};
/* ======================================================================= */

/* YouTube Music slab. Add playlists as { title, url, count, note }. count is the number of songs (used to pick a random one); note is optional.
   Example: { title: "Late night coding", url: "https://music.youtube.com/playlist?list=PLxxxx", note: "lo-fi and synth" } */
const MUSIC = {
  channel: "https://music.youtube.com/@aarickdas6443",
  handle: "@aarickdas6443",
  playlists: [
    { title: "latinaaaa", url: "https://music.youtube.com/playlist?list=PLVSGjUpJB9vnIWBzKZRg097oewOwoNfU3", count: 52 },
    { title: "What I like", url: "https://music.youtube.com/playlist?list=PLVSGjUpJB9vmShO_zCCSBTIIG01Bw-rib" },
    { title: "slutty music", url: "https://music.youtube.com/playlist?list=PLVSGjUpJB9vlUF4dpwMjmiUbiBnvvTLBy" },
    { title: "BLACK", url: "https://music.youtube.com/playlist?list=PLVSGjUpJB9vmDhM3lJNgOSMhMvrjUZXGh", count: 44 },
  ],
};
