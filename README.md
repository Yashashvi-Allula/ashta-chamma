# Ashta Chamma

**[Play it in your browser](https://yashashvi-allula.github.io/ashta-chamma/)**

The traditional Indian cowrie-shell race game (also known as Chowka Bhara or Ashta Chemma), playable in a web browser. Two to four players on a **5x5 Classic** or **7x7 Grand** board.

- Play on one screen, against the computer, or **online with friends** using a room code
- **English, Telugu and Hindi**
- **Save and resume** a match
- **Install** it on a phone and play offline

The game itself is [`index.html`](index.html): plain HTML, CSS and JavaScript with no build step.

![7x7 Grand board during a four-player game](screenshots/board-7x7.jpg)

| Setup screen | 5x5 Classic |
| --- | --- |
| ![Setup screen](screenshots/setup.jpg) | ![5x5 Classic board](screenshots/board-5x5.jpg) |
| **Online lobby** | **In Telugu** |
| ![Online lobby with a room code](screenshots/online-lobby.jpg) | ![The game in Telugu](screenshots/telugu.jpg) |

## How to run it

**In the browser:** open **https://yashashvi-allula.github.io/ashta-chamma/**.

**Install on a phone:**

- **Android (Chrome):** press **Install as an app** on the setup screen, or use the browser menu and choose **Add to Home screen**.
- **iPhone or iPad (Safari):** tap **Share**, then **Add to Home Screen**.

Open it once with internet. After that, single-device play works offline. Online play always needs internet.

**From a download:** `index.html` also runs on its own when opened in a recent browser. Online play then fetches the connection library from the internet.

**Your own copy on GitHub Pages:** open the repository's **Settings**, then **Pages**, choose **Deploy from a branch**, pick `main` and `/ (root)`, and press **Save**. Invite links use the address the game is opened from.

## How to use it

1. **Choose the board:** 5x5 Classic or 7x7 Grand.
2. **Seat the players:** set each of the four sides to **Person**, **Computer** or **Empty**. At least two seats must be filled.
3. Press **Start game**.
4. On your turn, press **Roll the cowries**.
5. Press one of the glowing pawns. Hover over it first (or move to it with Tab) to see the path and landing square.

## Playing online with friends

**The host**

1. Choose **Online with friends**.
2. Set each seat to **Me**, **Friend**, **Computer** or **Empty**.
3. Press **Create room**, then send the 6-character code or the invite link to your friends.
4. When every friend seat shows **Joined**, press **Start online game**.

**Friends** open the invite link, or choose **Online with friends**, type the code and press **Join**.

Good to know:

- The host's page runs the match, so the host must keep it open. A host who reloads can press **Resume match**, and friends reconnect by themselves.
- A friend who reloads or loses signal gets the same seat back. While they are away, the host can press **Let computer play**.
- Only the host can change the board or restart.
- Devices connect to each other directly (WebRTC) through the free public [PeerJS](https://peerjs.com/) service, which introduces them. There is no game server, account or cost. Some office, college or mobile networks block this kind of connection; if joining fails, try another network.
- Anyone who has the room code can take a free friend seat, so share it only with the people you want to play with.

## Saving and resuming

The match is saved in your browser after every roll and move. If you close or reload the page, press **Resume match** on the setup screen. Saves stay on that device. Finishing a match, **Discard** or **Change players** removes the save.

## Languages

Use the menu in the top corner to switch between English, తెలుగు and हिन्दी at any time, including mid-match. Each player online can use a different language.

| Seat | Colour | Pawn shape |
| --- | --- | --- |
| Kumkum (bottom) | Vermilion red | Circle |
| Haldi (right) | Turmeric yellow | Rounded square |
| Mor (top) | Peacock green | Diamond |
| Neel (left) | Indigo blue | Hexagon |

People on one device share the screen and take turns. Turns go anti-clockwise around the board: bottom, right, top, left.

### Controls

| Control | What it does |
| --- | --- |
| 5x5 / 7x7 | Switches the board and starts a new match with the same players. Asks first if a match is under way. |
| How to play | Rules and path diagrams. A single-device game pauses while it is open. |
| Sound on / off | Mutes or unmutes all sounds. |
| Speed 1x / 2x | Speeds up computer turns and animations. |
| Restart | Restart with the same players, or go back to change them. Online, only the host can. |
| `R` key | Roll. |
| `1` to `4` keys | Move that pawn. |

The board mode, seats, language, sound and speed are remembered in your browser. On narrow phone screens the toolbar shows icons instead of words.

## Rules

### Goal

Be the first to bring all four of your pawns into the centre square, the inner Home. All pawns begin on your starting square at the middle of your side.

### The two boards

| | 5x5 Classic | 7x7 Grand |
| --- | --- | --- |
| Squares | 25 | 49 |
| Cowrie shells | 4 | 6 |
| Extra roll on | 4 or 8 | 6 or 12 |
| Turn void on | Third 4 or 8 in a row | Third 6 or 12 in a row |
| Safe squares | 4 | 12 |

### Rolling the cowries

Your roll is the number of shells that land mouth up. If none do, the roll is worth more than any other.

| Shells mouth up | 5x5 value | Chance | 7x7 value | Chance |
| --- | --- | --- | --- | --- |
| 0 | **8** (Ashta) | 1 in 16 | **12** (Bara) | 1 in 64 |
| 1 | 1 | 4 in 16 | 1 | 6 in 64 |
| 2 | 2 | 6 in 16 | 2 | 15 in 64 |
| 3 | 3 | 4 in 16 | 3 | 20 in 64 |
| 4 | 4 (Chamma) | 1 in 16 | 4 | 15 in 64 |
| 5 | | | 5 | 6 in 64 |
| 6 | | | 6 | 1 in 64 |

### Moving

- Move **one** pawn by the **whole** roll.
- If no pawn can move, the turn passes. After an extra-roll number you still roll again.
- Your own pawns may share any square.

### The path

Every player follows the same spiral, turned to face their side:

- **5x5:** outer ring anti-clockwise, inner ring clockwise, then Home.
- **7x7:** outer ring anti-clockwise, middle ring clockwise, inner ring anti-clockwise, then Home.

The grids below show the bottom player's path. `0` is the starting square, the highest number is Home, and `*` marks a safe square.

**5x5**

```
 10    9    8*   7    6
 11   18   19   20    5
 12*  17   24   21    4*
 13   16   23   22    3
 14   15    0*   1    2
```

**7x7**

```
 15   14   13   12*  11   10    9
 16   29*  30   31   32   33*   8
 17   28   45   44*  43   34    7
 18*  27   46*  48   42*  35    6*
 19   26   47   40*  41   36    5
 20   25*  24   39   38   37*   4
 21   22   23    0*   1    2    3
```

On the 7x7 board the last step, from 47 into Home, is diagonal. A route from a side square through all 49 squares cannot use straight steps only.

### Safe squares (marked X)

Nobody can be captured on a safe square, and pawns of different players may share it. Squares are written as `(row, column)`, counting from 0 at the top left.

- **5x5:** the four starting squares `(0,2) (2,4) (4,2) (2,0)`.
- **7x7:** the four starting squares `(0,3) (3,6) (6,3) (3,0)`, the middle-ring corners `(1,1) (1,5) (5,5) (5,1)` and the inner-ring midpoints `(2,3) (3,4) (4,3) (3,2)`.

### Capturing

Land on an opponent on any other square and all their pawns there go back to their starting square. You earn another roll. A roll that is both an extra-roll number and a capture earns one extra roll, not two.

### Kill to enter

You must capture at least one opponent pawn before any of your pawns may leave the outer ring. Until then they keep circling it. The padlock beside each player's name shows **Locked** or **Open**.

### Winning

Reaching Home needs an exact roll. The first player with all four pawns Home wins.

## The computer player

For every legal move, the computer scores:

- capturing an opponent, especially the first capture that opens the inner rings
- bringing a pawn Home
- escaping danger and avoiding squares an opponent can hit on their next roll
- reaching a safe square
- making progress towards the centre
- getting within reach of an opponent

It then plays the highest score. In simulated games it beat a player moving at random 97% to 99% of the time. That measures it against random play only, not against people.

## How the code is organised

| File | Purpose |
| --- | --- |
| `index.html` | The whole game |
| `manifest.webmanifest`, `icons/` | Install as an app |
| `sw.js` | Offline support |
| `vendor/peerjs.min.js` | [PeerJS](https://github.com/peers/peerjs) 1.5.4, MIT licence, used for online play |

`index.html` is in numbered sections:

| Section | Contents |
| --- | --- |
| 1 | Board modes and the hardcoded paths for all four seats |
| 2 | Rules engine (no screen code): legal moves, captures, winning |
| 3 | Computer player |
| 4 | Turns: one function that applies a roll or a move to the match |
| 5 | English, Telugu and Hindi text |
| 6 | Settings and sounds, generated with the Web Audio API (no audio files) |
| 7 | Drawing the board, pawns and cowries |
| 8 | Screen state: players, move log, move previews |
| 9 | Playing actions and animations |
| 10 | Starting, saving and resuming |
| 11 | Online play |
| 12 | Setup screen, dialogs, controls and install |

The host of an online game throws the cowries and checks each request. Every screen then applies the same action with the same function, so they stay in step.

To change a board, edit its entry in `MODES` and its path array (`PATHS_5` or `PATHS_7`).

To add a language, add a block to `LANGS` with the same keys and an `<option>` to the language menu. When you change files that are cached for offline use, raise the `CACHE` name in `sw.js`.
