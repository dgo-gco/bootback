# Bootback — 1998

A dependency-free, interactive recreation of a 1998 desktop and personal web portal. Built with HTML, CSS, and vanilla JavaScript.

## Run

Open index.html directly, or in this folder run:

    python3 -m http.server 1998

Then visit http://localhost:1998.

## Explore

- Browse the local web directory, search categories, and use back/forward history.
- Sign the guestbook (saved in this browser).
- Enter the simulated chat room and compose local mail drafts.
- Write and download notes; draw and download PNG pictures.
- Play Minesweeper with first-click safety, flags, a timer, and restart.
- Drag, maximize, minimize, and close windows. Reopen them from Start or the taskbar.
- Choose Disconnect in Start for a simulated dial-up sequence. Sound is opt-in via the tray music button.

This is a modern recreation, not a literal Windows emulator or an actual Internet browser. Chat replies are automated and mail is not sent. Local storage is used for notes, guestbook entries, visit counts, and mail drafts. No external dependencies or network services are required.

## Travel to 1999

Open **Year** on the desktop (or in Start), then choose **1999**. The second desktop also has Year, so you can return to 1998. Direct entry: `1999.html`.

The 1999 edition has its own `1999.html`, `1999.css`, and `1999.js`. The Year selector uses shared `year.css` and `year.js`.

1999 additions:
- Windows 98 SE-inspired desktop, Internet Explorer 5-style browser and a new portal homepage.
- Messenger with two simulated contacts, independent conversations and online/away/busy/offline status.
- TechAmp with three original synthesized 32-second audio tracks, play/pause/stop, previous/next, playlist and volume. Audio starts only after interaction.
- Millennium-themed pages, updated directory and Outlook Express-style local mail.
- All original working apps, including Paint, Notepad, Minesweeper, browser history and guestbook.

Notes, guestbook, mail and visit counts are separate per year. Paint drawings and games are temporary; download drawings before changing years. Messenger is a local simulation, not a connection to the former MSN service. The UI is an interpretation, not pixel-exact emulation. The desktop clock uses current local time; portal dates are fixed historical dates.

Historical references:
- Internet Explorer 5, March 18, 1999: https://news.microsoft.com/source/1999/03/18/microsoft-delivers-worlds-fastest-modern-browser-available-today
- Windows 98 SE, June 10, 1999: https://news.microsoft.com/source/1999/06/10/microsoft-announces-immediate-availability-of-windows-98-second-edition/
- MSN Messenger, July 21, 1999: https://news.microsoft.com/source/1999/07/21/microsoft-launches-msn-messenger-service/

## 2010 and mobile

Choose **Year → 2010** from any desktop, or open `2010.html` directly.

The 2010 desktop has its own HTML, CSS and JavaScript. Its stylesheet reuses the earlier application styles and adds a Windows 7-inspired glass theme, taskbar, calendar gadget, and browser design.

- Browser tabs maintain independent back/forward histories (up to eight tabs).
- Sticky Notes save automatically under a separate 2010 storage namespace.
- Social supports local posts, likes, comments, and deletion of your own posts. Changes persist in this browser; no account or external service is connected.
- Music playback, Messenger, Paint, Notepad, local mail and Minesweeper remain interactive.
- Show Desktop hides and restores open windows. Network status is a broadband-era simulation.
- Phones and narrow browser windows display a dismissible desktop-experience tip. Dismissal lasts for the current browser tab, including travel between years. Use Start to access apps when desktop icons are covered. Minesweeper has a touch-friendly Flag mode.

Run from the project directory with `python3 -m http.server 1998`, then open `http://localhost:1998`. All assets use relative paths. For static hosting, publish the project root containing index.html and the other HTML/CSS/JS files; no build step or external runtime dependencies are required. No deployment was performed as part of this update.

Historical design reference: Windows 7 was available before the 2010 setting, with a redesigned taskbar and translucent desktop styling: https://news.microsoft.com/source/2009/10/22/microsoft-simplifies-the-pc-with-windows-7/

Validation: Chrome interaction checks cover all three years, switching years, independent browser tabs, saved sticky notes, safe social-post rendering, likes, comments, reload persistence, deletion, desktop hide/restore, music playback, and mobile-tip dismissal. Desktop and 390px mobile layouts were visually inspected.

## 1990 — the first Web

Choose **Year → 1990** from any desktop, or open `1990.html`. It has its own `1990.html`, `1990.css` and `1990.js`, sharing only the Year/mobile helper with the other editions.

This is a NeXT-inspired graphical desktop, not a Windows theme or terminal browser. The original WorldWideWeb was a graphical browser/editor. The line-mode browser belongs to the following year and is deliberately not included in this 1990 setting.

- Navigate an original, locally written collection about hypertext, the proposal, the browser/editor and servers. These explanatory documents are not archival copies of the original pages.
- Desktop links use double-click by default. A single click selects a reference, Enter follows a focused link, and optional single-click mode is available. Phones use a single tap.
- Document → Open by reference accepts local names (`home`, `hypertext`, `proposal`, `browser`, `server`, `help`, `draft`) and the mapped CERN-style addresses shown in the UI. No external URLs are fetched by the simulated browser.
- Back and Forward track completed document loads. Stop cancels a pending simulated transfer and restores the last completed document.
- Slow simulation is an optional, illustrative two-second transfer with a progress meter and monitor log. It is not a historical benchmark or a real network trace. Choose Instant to remove the added wait; the preference is saved.
- Edit drafts, preview them safely as text, save in a separate 1990 storage namespace, and export `.txt` files. The plain-text editor is a simplified interpretation of the original browser/editor.
- Find highlights text and cycles through matches. View HTML source displays the recreated document markup.
- Use the dock or application menu to reopen hidden windows and access Year. Four year choices use a two-column layout for mobile readability.

Historical references:
- https://worldwideweb.cern.ch/ — CERN's reconstruction of the original browser.
- https://worldwideweb.cern.ch/worldwideweb/ — menus, document editing and double-click link interaction.
- https://home.cern/science/computing/the-birth-of-the-web/short-history-web/ — the first browser and server were running by the end of 1990.

Validation: Chrome checks passed for initial loading, transfer completion/cancellation, superseded requests, single-click selection, double-click navigation, keyboard-compatible activation, back/forward history, full references, unsupported references, search, safe draft rendering, persistence, HTML source, mobile tap navigation, and travel to later years. All other editions still render and link back to 1990. Desktop and 390px mobile screenshots were inspected.
