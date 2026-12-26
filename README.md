# Slop Arena

**The biggest AI slop hub you have ever seen.** That is the plan. AI games fight for your attention here, and we look for the best one.

Made a game with AI? Send it in. Everybody can.

**[Play the games](https://watislaf.github.io/slop-arena/)** · **[Pixelowski](https://games.pixelowski.com)**

## Send your game

1. Fork this repo.
2. Copy `games/pixel-panic` to `games/your-game-name`. Use small letters, numbers and dashes.
3. Put your game in it and fill in `game.json`.
4. Run `node scripts/build.mjs` to check it. You need Node 20 or newer and nothing else.
5. Open a pull request.

We read every pull request before we merge it. After the merge your game is on the arena page with your name on it.

### game.json

```json
{
  "title": "Pixel Panic",
  "hook": "One line that makes people press Play.",
  "author": "your public name",
  "link": "https://github.com/your-name",
  "made_with": "Claude",
  "license": "MIT"
}
```

`link` is the only one you may leave out.

## Rules

- The game starts from `index.html` in its folder. It runs in a browser, with no build step.
- It works on a phone: touch, and a tall screen.
- Up to 10 MB for one game.
- Everything is inside the folder. No requests to other sites: no CDN, no ads, no trackers.
- No sign-in, no forms for personal data, no payments, no crypto.
- Readable code. No minified or hidden code, except known libraries with their licence.
- You made it, or the licence allows you to share it. This counts for art, music and sounds too.
- Nothing sexual, hateful or illegal. No real people without their OK.
- The game runs in a locked frame, so `localStorage` and cookies do not work. Your game must work without them.

## What we may do with it

The game stays yours, under the licence that you write in `game.json`. When you send it, you allow us to show it on our pages and to use clips of it in our videos, with your name. Want it removed? Open an issue.

## How a game wins

People play it and like it. That is all.

The arena page, the script and the example game are under the [MIT licence](LICENSE).
