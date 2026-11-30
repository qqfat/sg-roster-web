[繁體中文](README.md) | [简体中文](README.zh-CN.md) | **English** | [Tiếng Việt](README.vi.md)

# Hero & Tactic Share

Export the heroes and tactics you own (with level and stars) and your current five teams as one line of text,
then share it with friends. Paste it into the web page to see what they have and how they build teams,
or plan your own teams and send the link.

## How to use

1. Download `sg-roster-export.exe` (Windows) from [Releases](../../releases/latest).
2. In your emulator, turn on **ADB** and set the resolution to **1600×900 landscape**. Leave the game on the
   world map (or in your city) with all windows closed.
3. Run the exe. It takes about 20 seconds (don't touch the emulator meanwhile), then prints a share code
   (`SG2…`) and copies it to the clipboard.
4. Open the web page, paste the code and press Load.

On the page you can:

- Browse heroes and tactics, filtered by faction, quality, troop type and tactic type. Hero cards show the troop types each
  hero can use, and Emperor and SP versions carry the same badge as in the game. Click one to see its attributes (base and
  growth per level) and tactic effects, calculated like the game does, with adjustable level and stars.
- Plan teams: five teams, three heroes each with two tactics, plus a formation (its bonuses and the targeting rate of
  each position are shown). Drag heroes or tactics to swap them.
  "Copy team link" and "Copy as text" share only the teams, not your own hero and tactic list.
- "Set as mine" remembers your own code; other people's teams then mark the heroes and tactics you don't have.
- Buildings: the resources, time and requirements (building levels, season, world events) for every level of every
  building. Pick your current and target level to get the total. Each level's effects and unlocks are listed too,
  such as the Palace's hero level cap, tactic level cap, equipment, gear promotion and newly buildable buildings.
- Hero EXP: the EXP for each level, the running total, the troop cap, and the Palace level needed to reach it.
- Building and EXP numbers come from the game data, without research, buffs or speed-ups.

The page is available in Traditional Chinese, Simplified Chinese, English and Vietnamese, picked from your
browser language; switch at the top right.

## Privacy and safety

- The page talks to no server. Codes are decoded in your browser; "my" code and your teams stay in this browser.
- The export tool only takes screenshots and taps through ADB: it presses General, Tactic, Formation, the team
  tabs and Back. It does not read memory, intercept traffic or modify game files.
- The exe is not code-signed, so Windows may show "Windows protected your PC": choose "More info" → "Run anyway".
- Each exe in Releases comes with its SHA-256 (`.sha256` file); check your download with `certutil -hashfile sg-roster-export.exe SHA256`.

## Limitations

- Game language: tested with Simplified Chinese and English; Traditional Chinese should work but is untested;
  Vietnamese and Korean are not supported yet.
- Emulator: tested on MuMu only. Only 1600×900 is supported.
- After a game update adds heroes or tactics, they are recognized only once this project is updated.

Game images and names belong to the game's publisher. Third-party components: [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
