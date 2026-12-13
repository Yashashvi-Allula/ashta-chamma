# Ashta Chamma

**[Play it in your browser](https://yashashvi-allula.github.io/ashta-chamma/)**

The traditional Indian cowrie-shell race game (also known as Chowka Bhara or Ashta Chemma), playable in a web browser. Two to four players, each a person or the computer, on a **5x5 Classic** or **7x7 Grand** board.

The whole game is one file, [`index.html`](index.html): plain HTML, CSS and JavaScript with no build step and nothing to install.

![7x7 Grand board during a four-player game](screenshots/board-7x7.jpg)

| Setup screen | 5x5 Classic |
| --- | --- |
| ![Setup screen](screenshots/setup.jpg) | ![5x5 Classic board](screenshots/board-5x5.jpg) |

## How to run it

**On your computer:** download `index.html` and open it in a recent version of Chrome, Edge, Firefox or Safari. The game works offline; only the two decorative fonts need internet, and it falls back to system fonts without them.

**As a website with GitHub Pages:**

1. Open the repository's **Settings**, then **Pages**.
2. Under **Build and deployment**, choose **Deploy from a branch**.
3. Pick the `main` branch and the `/ (root)` folder, then **Save**.
4. After a minute or two the game is at `https://<your-username>.github.io/<repository-name>/`.

On a free GitHub account, Pages works only for public repositories.

## How to use it

1. **Choose the board:** 5x5 Classic or 7x7 Grand.
2. **Seat the players:** set each of the four sides to **Person**, **Computer** or **Empty**. At least two seats must be filled.
3. Press **Start game**.
4. On your turn, press **Roll the cowries**.
5. Press one of the glowing pawns. Hover over it first (or move to it with Tab) to see the path and landing square.

People share one screen and take turns. There is no online play between separate devices.

| Seat | Colour | Pawn shape |
| --- | --- | --- |
| Kumkum (bottom) | Vermilion red | Circle |
| Haldi (right) | Turmeric yellow | Rounded square |
| Mor (top) | Peacock green | Diamond |
| Neel (left) | Indigo blue | Hexagon |

Turns go anti-clockwise around the board: bottom, right, top, left.

### Controls

| Control | What it does |
| --- | --- |
| 5x5 / 7x7 | Switches the board and starts a new match with the same players. Asks first if a match is under way. |
| How to play | Rules and path diagrams. The game pauses while it is open. |
| Sound on / off | Mutes or unmutes all sounds. |
| Speed 1x / 2x | Speeds up computer turns and animations. |
| Restart | Restart with the same players, or go back to change them. |
| `R` key | Roll. |
| `1` to `4` keys | Move that pawn. |

The board mode, seats, sound and speed are remembered in your browser. A match in progress is not saved, so reloading the page ends it.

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

Everything is in `index.html`, in numbered sections:

| Section | Contents |
| --- | --- |
| 1 | Board modes and the hardcoded paths for all four seats |
| 2 | Rules engine (no screen code): legal moves, captures, winning |
| 3 | Computer player |
| 4 | Settings and sounds, generated with the Web Audio API (no audio files) |
| 5 | Drawing the board, pawns and cowries |
| 6 | Screen state: players, move log, move previews |
| 7 | Turn flow and animations |
| 8 | Setup screen, dialogs and controls |

To change a board, edit its entry in `MODES` and its path array (`PATHS_5` or `PATHS_7`).
