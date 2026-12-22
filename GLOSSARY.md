🇵🇱 [Wersja polska](GLOSSARY.pl.md)

# Glossary

Terms I've learned while studying software development with AI.
Terms are grouped by category and sorted alphabetically within each one.

- [Terminal](#terminal)
- [Git](#git)
- [GitHub](#github)
- [Documentation](#documentation)
- [Claude Code](#claude-code)
- [Web development](#web-development)
- [Trading](#trading)

---

## Terminal

### Background process
A program that keeps running "behind" the terminal, so you can do other things while it works. Typical for a server, which has to keep running the whole time you test the app in the browser.
- **Design analogy:** Like a file exporting in the background while you keep designing.
- **Example:** `npm start` run in the background to start the deal ticket server during a test.

### Command
An instruction you type into the terminal and confirm with Enter. It usually consists of a program name, options (starting with `-`) and arguments.
- **Design analogy:** Like a keyboard shortcut, but written out in full: precise and repeatable.
- **Example:** `ls -la` (list all files in the current folder, including hidden ones)

### Command Line Tools
Apple's package of developer tools for macOS. Among other things, it includes `git`. Without it, many terminal commands won't work.
- **Design analogy:** Like installing a font package before you can use those typefaces in your designs.
- **Example:** `xcode-select --install`

### curl
A terminal program that sends HTTP requests and prints the response. Useful for testing an API without opening a browser.
- **Design analogy:** Like testing a single component in isolation before placing it on a screen.
- **Example:** `curl localhost:3000/api/instruments`

### Heredoc
A way to pass a whole block of text to a command right in the terminal, between a start marker and an end marker (often `EOF`). With the marker in quotes (`<<'EOF'`), the shell copies the text literally and doesn't treat characters like `$` or backticks as instructions.
- **Design analogy:** Like pasting text as plain text: it goes in exactly as written, with no formatting applied on the way.
- **Example:** `pbcopy <<'EOF'` … `EOF` when copying the pull request description

### Home directory (~)
Your personal folder on the computer (`/Users/<your-name>`). The `~` sign is its shortcut.
- **Design analogy:** Like your personal Drafts space in Figma: your own place, separate from everyone else's.
- **Example:** `cd ~` (go to your home directory)

### PATH
A list of folders where the shell looks for programs when you type a command. If a program isn't in any of them, you get the error `command not found`.
- **Design analogy:** Like the libraries enabled in a Figma file: you can only use components from libraries that are switched on.
- **Example:** `echo $PATH`

### pbcopy and pbpaste
macOS commands for the clipboard. **pbcopy** saves text to the clipboard (like Cmd + C), and **pbpaste** prints what's in it (like Cmd + V). The `<` sign feeds a file's contents into a command.
- **Design analogy:** Copy and paste, but from the terminal instead of with the keyboard.
- **Example:** `pbcopy < pr-description.md` (copies the pull request description); `pbpaste | head -1` (shows its first line)

### Shell (bash, zsh)
The program running inside the terminal that reads your commands and executes them. **zsh** is the default shell on macOS today; **bash** is an older, very popular one. Most commands work the same in both.
- **Design analogy:** The terminal is the window, the shell is the interpreter behind it, like a translator who turns your words into actions.
- **Example:** `echo $SHELL` (shows which shell you're using)

### Syntax check (node --check)
A quick check that the code is written "grammatically" correctly (closed brackets, no typos in keywords), without running it. It doesn't tell you whether the logic is right, only that the program can be read at all.
- **Design analogy:** Like a spell check: it catches typos, but it won't tell you whether the copy makes sense.
- **Example:** `node --check projects/deal-ticket/frontend/app.js`

### Terminal
An app where you work with your computer through text commands instead of clicking.
- **Design analogy:** Like setting exact values in the properties panel instead of dragging with the mouse: less visual, but more precise and faster once you know it.
- **Example:** Open it with Cmd + Space, type "Terminal", press Enter.

---

## Git

### .gitignore
A file listing files and folders that Git should ignore: it won't track them or suggest adding them to a commit. Useful for private settings, passwords and temporary files.
- **Design analogy:** Like hiding helper layers before exporting: they're in your file, but they don't end up in the deliverable.
- **Example:** A line `.claude/settings.local.json` in the `.gitignore` file

### Branch
A separate line of work within a repository. You can experiment on a branch without touching the main version.
- **Design analogy:** Exactly like branching in Figma: you work on a copy, then merge it back.
- **Example:** `git switch -c new-idea` (create a new branch and switch to it)

### Commit
A saved snapshot of changes with a short description of what was done.
- **Design analogy:** A named version in Figma's version history.
- **Example:** `git commit -m "Add README"`

### Commit hash
The unique identifier of a commit: a long string of letters and digits, usually shortened to its first 7 characters (e.g. `62ed60c`).
- **Design analogy:** Like a version number, but generated automatically and guaranteed to be unique.
- **Example:** `git show 62ed60c` (show what that commit changed)

### Diff
A comparison that shows what changed between two versions: added lines (`+`) and removed lines (`-`).
- **Design analogy:** Like putting "before" and "after" screens side by side.
- **Example:** `git diff`

### Fast-forward
The simplest way Git can bring in new commits: when your branch has nothing new of its own, Git just moves it forward to the latest commit, without combining anything. You'll see the word "Fast-forward" after `git pull` when you haven't changed anything locally.
- **Design analogy:** Like updating a file you haven't touched to the latest version: there's nothing to reconcile, you just jump ahead.
- **Example:** `git pull` on `main` → "Updating 2838d4b..110fba0 Fast-forward"

### Git
A version control system: a program that remembers the full history of changes to files in a project. It runs locally on your computer.
- **Design analogy:** Figma's version history, but for any kind of file and fully under your control.
- **Example:** `git --version`

### git add (staging)
Chooses which changes go into the next commit. The **staging area** is a kind of waiting room for changes.
- **Design analogy:** Like selecting frames before exporting: only the selected ones get exported.
- **Example:** `git add README.md`

### git branch -d (deleting a branch)
Deletes a local branch once its work is merged. Small `-d` is the safe version: Git refuses if the branch has commits that aren't in `main` yet. Capital `-D` deletes without checking, so use it only when you're sure. A deleted branch can still be recovered from its last commit hash.
- **Design analogy:** Deleting a Figma page only after checking that all its frames have been moved to the main page.
- **Example:** `git branch -d fix/direction-after-instrument-change` → "Deleted branch … (was 3501582)"

### git checkout
The older command for switching branches. `git checkout main` does the same as `git switch main`: it swaps the files in your folder for the version on that branch. Nothing is lost, because the other branch keeps its commits. Newer Git versions split `checkout` into `git switch` (branches) and `git restore` (files), which is clearer, but `checkout` still works and you'll see it in many tutorials.
- **Design analogy:** Like switching between pages in a Figma file: the canvas shows a different page, but the other pages are still there.
- **Example:** `git checkout main` → "Switched to branch 'main'" after finishing work on `docs/prd-deal-ticket-v2`

### git fetch --prune
`git fetch` downloads the latest information from GitHub (new commits and branches) without changing your files. The `--prune` option also removes remote-tracking branches that no longer exist on GitHub. It only tidies your local copy and never deletes anything on the server.
- **Design analogy:** Refreshing the list of shared files and removing shortcuts to files someone has already deleted from the cloud.
- **Example:** `git fetch --prune` → "[deleted] (none) -> origin/feature/deploy-render" after the branch was deleted on GitHub when its PR was merged

### git log
Shows the commit history: who changed what, when, and why.
- **Design analogy:** The version history panel in Figma.
- **Example:** `git log --oneline`

### git restore
Throws away uncommitted changes in a file and brings back the version from the last commit. It can't be undone, because those changes were never saved in Git, so check with `git status` and `git diff` first.
- **Design analogy:** Like "Revert to last saved version" on a file: everything since the last save is gone.
- **Example:** `git restore projects/deal-ticket/data/orders.json` removed 9 test orders saved during manual testing.

### git revert
Undoes a commit by adding a **new** commit that does the exact opposite. The original commit stays in history. That's the safe way to undo something that's already been pushed. The alternative, deleting a commit (`git reset` followed by `git push --force`), rewrites history: it can break other people's copies of the branch and erases the record of what happened.
- **Design analogy:** Like saving a new version "restored previous look" in Figma's version history, instead of erasing versions from the history.
- **Example:** `git revert 3d6e6a0` (undo the deliberate median bug from the CI experiment)

### git status
Shows the current state of the repository: which branch you're on, which files have changed and which are staged.
- **Design analogy:** A quick look at the file's status before handoff: what's done and what's still in progress.
- **Example:** `git status`

### git switch -c (creating a branch)
Creates a new branch from the place you're on and switches to it in one step. Plain `git switch name` only moves to a branch that already exists. It's the newer, clearer version of `git checkout -b`.
- **Design analogy:** Like "Create branch" in Figma: a copy of the current state where you can work without touching the main file.
- **Example:** `git switch -c feature/system-states` → "Switched to a new branch 'feature/system-states'", made from `main` before step 2 of the Deal Ticket v2 PRD

### HEAD
A "you are here" marker that points to the commit you're currently working on.
- **Design analogy:** The version that's currently open in the version history.
- **Example:** `git show HEAD`

### main
The default, main branch of a repository: the "official" version of the project.
- **Design analogy:** The main file in Figma, as opposed to its branches.
- **Example:** `git switch main`

### Merge
Combining changes from one branch into another.
- **Design analogy:** Merging a Figma branch back into the main file.
- **Example:** `git merge new-idea`

### Merge commit
A special commit that records the moment two branches were joined. GitHub creates one when you merge a pull request; it has two "parents": the last commit of `main` and the last commit of the branch.
- **Design analogy:** The entry in Figma's version history saying "Merged branch …": a marker of when the branch went into the main file.
- **Example:** `110fba0 Merge pull request #1 from Megi1982/fix/direction-after-instrument-change`

### origin
The conventional name for the main remote. It's just a label for a long address.
- **Design analogy:** Naming a layer "Header" instead of "Rectangle 47".
- **Example:** `git remote -v` (list remotes and their addresses)

### pull
Downloads new changes from the remote and merges them into your local branch.
- **Design analogy:** Accepting library updates to get the latest version of components.
- **Example:** `git pull`

### push
Sends your local commits to the remote (e.g. to GitHub).
- **Design analogy:** Clicking "Publish" in a component library: your changes become visible to others.
- **Example:** `git push`

### remote
A copy of the repository on a server (e.g. on GitHub), saved in your repository as an address.
- **Design analogy:** A shared file in the cloud, as opposed to a file that lives only on your drive.
- **Example:** `git remote add origin git@github.com:Megi1982/nauka-ai.git`

### Remote-tracking branch
Your repository's local note of where a branch on the remote was the last time you talked to it, e.g. `origin/main`. It doesn't update by itself, so it can point to a branch that has since been deleted on GitHub. `git branch -r` lists these notes, while `git ls-remote` asks GitHub about its current state.
- **Design analogy:** A bookmark to a shared Figma file: it stays in your list even after someone deletes the file, until you refresh.
- **Example:** `origin/docs/live-demo-link` was still visible locally after the branch had been deleted on GitHub

### Repository
A project folder tracked by Git, together with its full change history (stored in a hidden `.git` folder).
- **Design analogy:** A Figma project with all its files and their history.
- **Example:** `git init` (turn the current folder into a repository)

### Untracked file
A file in the repository folder that Git doesn't track yet: it has never been added to a commit. `git status --short` marks it with `??`.
- **Design analogy:** A new frame on the canvas that isn't part of any published version yet.
- **Example:** `git status --short` → `?? GLOSSARY.md`

---

## GitHub

### Bug report
A description of an error that lets someone else reproduce and fix it. Format: **steps to reproduce**, **current behaviour**, **expected behaviour** and **risk** (what can go wrong for the user). On GitHub it usually lives in an issue.
- **Design analogy:** Like a good usability-test note: what the user did, what happened, what should have happened and why it matters.
- **Example:** "After switching the instrument, the old stop loss and take profit stay in the form" in the deal ticket demo.

### CD (Continuous Deployment)
The next step after CI: once a change lands on the main branch, it's published to the live app automatically, with no manual upload. CI checks the change, CD ships it.
- **Design analogy:** Like a design system library that republishes itself every time an approved change is merged, so every file gets the update without anyone clicking "Publish".
- **Example:** Render's Auto-Deploy: every push to `main` rebuilds and restarts the deal ticket demo.

### CI (Continuous Integration)
The practice of checking every change automatically before it reaches the main version: a computer runs the tests on each push and pull request. The PR gets a green check or a red cross, so problems are caught before merging, not after.
- **Design analogy:** Like an automatic design review that runs on every change to the design system, before it's published to the library.
- **Example:** The "Tests" check on a pull request in this repository

### Code review
Another person reads your changes before they're merged, leaves comments and suggests improvements.
- **Design analogy:** A design critique or design review.
- **Example:** Done in a pull request on GitHub, in the "Files changed" tab.

### Fingerprint
A short "imprint" of a key, used to check that a key is the right one. The first time you connect to a server over SSH, you're asked to confirm its fingerprint.
- **Design analogy:** Like comparing HEX codes to make sure two colors are exactly the same.
- **Example:** `ssh-keygen -lf ~/.ssh/id_ed25519.pub` (show your public key's fingerprint)

### GitHub
An online service that hosts Git repositories and adds collaboration tools: pull requests, code review, issues. **Git** is the tool; **GitHub** is the place where you share your work.
- **Design analogy:** If Git is version history, GitHub is the Figma cloud with sharing and comments.
- **Example:** https://github.com/Megi1982/nauka-ai

### GitHub Actions
GitHub's built-in service for automation, such as CI. You describe in a workflow file what should happen and when; GitHub then starts a temporary computer (a **runner**), does the steps and shows the result next to the commit or pull request. Free for public repositories.
- **Design analogy:** Like a Figma plugin that runs on its own every time a file is published, instead of someone clicking it by hand.
- **Example:** The "Actions" tab on the repository page on GitHub

### Issue
A ticket on GitHub for a single problem or task: a bug, an idea, a backlog item. It has a title, a description, labels and its own discussion, and a pull request can close it automatically with "Closes #number".
- **Design analogy:** Like a Jira ticket or a comment pinned to a frame, but living right next to the code.
- **Example:** The issue for PRD backlog item B1, "Arrow keys in the Buy/Sell radio group"

### Pull request (PR)
A proposal on GitHub to merge changes from your branch into another one (usually `main`). It's the place for discussion and code review.
- **Design analogy:** Presenting a design branch for review before merging it into the main file.
- **Example:** `gh pr create` (using the GitHub CLI tool)

### Squash and merge
One of the ways to merge a pull request on GitHub: all the commits from the branch are combined into a single commit on `main`. History stays short and clean, but the individual steps are no longer visible in `main`. A regular **merge** keeps every commit plus a merge commit.
- **Design analogy:** Like flattening a layer group into one layer: the result looks the same, but the separate steps are gone.
- **Example:** The arrow next to the "Merge pull request" button → "Squash and merge"

### SSH key (public and private)
A pair of files used to log in securely without a password. The **public key** is shared with GitHub; the **private key** stays on your computer and must never be shared.
- **Design analogy:** An office access card: the reader (GitHub) knows your card, and the card itself (private key) stays with you.
- **Example:** `ssh -T git@github.com` (check that GitHub recognizes your key)

### Workflow (YAML)
A GitHub Actions recipe saved as a file in `.github/workflows/`. It says **when** to run (`on:`, e.g. on every pull request) and **what** to do (`jobs:` made of `steps:`). It's written in **YAML**, a simple text format where indentation (spaces) shows what belongs to what.
- **Design analogy:** Like a written handoff checklist: the trigger ("when a design is ready for dev") and the steps, in order.
- **Example:** `.github/workflows/test.yml` (check out code → set up Node → `npm ci` → `npm test`)

---

## Documentation

### `<details>` (collapsible section)
An HTML tag that also works in Markdown on GitHub. It hides content behind one clickable line, the `<summary>`, and the reader expands it only if they want to.
- **Design analogy:** Like a collapsed layer group or an accordion: the content is there, but it doesn't take up space until you open it.
- **Example:** `<details><summary>🇵🇱 Wersja polska</summary>` … `</details>` in the pull request description

### Acceptance criteria
Conditions a feature must meet to count as done. Good ones are testable: anyone can check them and get the same yes or no answer.
- **Design analogy:** Like a design QA checklist: "16 px padding, focus state visible, contrast at least 4.5:1", rather than "looks good".
- **Example:** "Then the potential loss is 200.00 USD" in story A1 of `projects/deal-ticket/docs/PRD.md`

### Backlog
A list of work that's been found and described, but isn't planned yet. Items wait there until someone decides to do them, so nothing gets lost and current work doesn't grow without control.
- **Design analogy:** Like a "parking lot" frame in Figma or FigJam: good ideas go there so they don't derail the current design.
- **Example:** Section 10 of `projects/deal-ticket/docs/PRD.md`, item B1 (arrow keys in the Buy/Sell group)

### Frontmatter
A block of settings at the very top of a Markdown file, between two `---` lines. Programs read it as configuration; it isn't shown as part of the text.
- **Design analogy:** Like layer properties in Figma: invisible on the canvas, but they decide how the element behaves.
- **Example:** `---` / `name: dziennik` / `---` at the top of `SKILL.md`

### Given / When / Then
A fixed format for writing acceptance criteria: **Given** the starting situation, **When** the user does something, **Then** the expected result. Each line maps almost directly to an automated test.
- **Design analogy:** Like a prototype flow annotation: start screen, interaction, destination screen.
- **Example:** "Given EUR/USD, Buy, 1 lot at 1.08500, when I open the summary, then the margin is 3,616.67 USD" in the PRD

### Markdown
A simple way to format text using characters: `#` for headings, `-` for list items, `**text**` for bold.
- **Design analogy:** Like text styles, but applied by typing symbols instead of choosing from a menu.
- **Example:** `## Heading` / `- list item` / `**bold**`

### PRD (Product Requirements Document)
A document that describes what to build and why, before anyone builds it: the problem, the user, goals and metrics, scope, user stories and risks. It says "what" and "why", not "how" in code.
- **Design analogy:** Like a design brief, extended with measurable goals and testable criteria for done.
- **Example:** `projects/deal-ticket/docs/PRD.md` (English) and `PRD.pl.md` (Polish)

### README
The "front page" of a repository. GitHub automatically displays the `README.md` file on the repository's main page.
- **Design analogy:** The cover page of a Figma file: it's the first thing people see.
- **Example:** `README.md` (English) and `README.pl.md` (Polish) in this repository

### User story
A short description of a need from the user's point of view: "As a [user], I want [something], so that [reason]". It keeps the focus on the user's goal rather than on a feature.
- **Design analogy:** Like a job story or a "how might we" from a workshop, turned into a unit of work for the team.
- **Example:** "As a trader, I want to see my potential loss before I send an order, so I know what is at stake." (story A1 in the PRD)

---

## Claude Code

### allowed-tools
A setting in a skill's frontmatter that lists the commands Claude may run without asking me while that skill is running. Anything not on the list still needs my approval, which is why `git push` is deliberately left out of `/dziennik`.
- **Design analogy:** Like editor vs. viewer access: you grant exactly the rights a task needs, and keep publishing for yourself.
- **Example:** `allowed-tools: Bash(git add:*), Bash(git commit:*)`

### Claude memory
Notes Claude saves between sessions: facts about me and my preferences (e.g. "always create an English version"). They're stored in files on my computer, outside the repository.
- **Design analogy:** Like a team onboarding doc that a new collaborator reads before starting work.
- **Example:** Ask Claude: "Remember that…"

### CLAUDE.md
A file in the repository with instructions for Claude. Claude reads it at the start of every session. Unlike memory, it's part of the repository and anyone can see it.
- **Design analogy:** A project brief or a set of design principles.
- **Example:** `cat CLAUDE.md` (display the file's contents)

### Co-Authored-By
A line at the end of a commit message that marks a co-author. GitHub shows all co-authors next to the commit.
- **Design analogy:** Crediting collaborators in a case study.
- **Example:** `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`

### Harness
The software around an AI model that gives it tools (files, commands, a browser), a "think → act → check" loop, permissions (permission prompts, manual/auto modes), and memory and context (CLAUDE.md, autocompact). The model on its own only reads and writes text; the harness lets it act. The harness is the model's immediate surroundings. The ecosystem is everything you can plug into it (MCP servers, skills, other agents). A second meaning: an "eval harness", a set-up for testing models automatically.
- **Design analogy:** The model is the engine, and the harness is the whole car: steering wheel, brakes, dashboard and seat belts. Or a workstation with its tools and safety rules, while the ecosystem is the whole office.
- **Example:** Claude Code is a harness: "Ran 1 shell command", the "Do you want to proceed?" prompt and manual mode are its work, not the model's.

### Permission modes
Settings that decide how much Claude can do without asking for my approval. I switch between them with the **Shift + Tab** shortcut; the current mode is shown at the bottom of the screen.
- **manual:** asks before every file edit and command. *When to use:* when I'm learning something new and want to see and understand every step.
- **accept edits:** edits files without asking, but still asks before running commands. *When to use:* when I trust the direction and don't want to approve every small file change, but still want control over commands.
- **plan:** only reads and prepares a plan; changes nothing until I approve it. *When to use:* for bigger tasks with many files and decisions (see [Plan mode](#plan-mode)).
- **auto:** acts independently, with safety checks, and stops before risky actions. *When to use:* for well-defined, repeatable tasks where I already know what the result should look like.
- **Design analogy:** Levels of autonomy for a team member, from approving every decision to fully delegating a task.
- **Example:** Shift + Tab → manual → accept edits → plan → …

### Permission prompt
The question Claude shows before it takes an action that isn't pre-approved, e.g. running a command or editing a file. It shows exactly what will happen, and I choose whether to allow it (once or permanently) or refuse. Before approving, it's worth reading the command and Claude's explanation of it.
- **Design analogy:** Like the "Publish library changes?" dialog in Figma: one last chance to check what's going out before it happens.
- **Example:** "Do you want to proceed?" → Yes / Yes, and don't ask again / No

### Permission rules (allow, ask)
Lists in `permissions` in a settings file that decide, command by command, what Claude may do. Commands on the **allow** list run without asking. Commands on the **ask** list always need my approval, even if a broader rule in `allow` would let them through. `:*` at the end means "with anything after it".
- **Design analogy:** Like locking a layer in Figma: nothing changes day to day, but it protects against an accidental edit.
- **Example:** `"ask": ["Bash(git push:*)"]` in `.claude/settings.local.json`, so Claude always asks before sending anything to GitHub.

### Plan mode
A permission mode in which Claude first only reads files and prepares a plan. I can approve the plan or correct it ("Tell Claude what to change"), and Claude only starts making changes after I approve it. Worth using for bigger tasks with many files and decisions, not for small fixes.
- **Design analogy:** A kickoff with the team: first we agree on the approach together, and only then does someone start the work.
- **Example:** Press Shift + Tab until you see "plan mode", then describe the task.

### settings.local.json
A Claude Code settings file in the `.claude/` folder that stores my personal, local settings for this project, e.g. which commands Claude may run without asking. It isn't shared, so it's listed in `.gitignore`.
- **Design analogy:** Your personal app preferences (like zoom level or nudge amount): they affect how you work, but they aren't part of the shared file.
- **Example:** `.claude/settings.local.json`

### Skill (slash command)
A Markdown file with step-by-step instructions that Claude follows when I type `/name`. It isn't a program, just a written-down procedure. Skills for one project live in `.claude/skills/<name>/SKILL.md` and are saved in Git like any other file.
- **Design analogy:** Like a master component in Figma: you design the recipe once, then insert it in one move and it always works the same way.
- **Example:** `/dziennik` runs `.claude/skills/dziennik/SKILL.md`

### Tokens
The units in which AI counts text: a token is usually a piece of a word, a short word or a punctuation mark. Everything in a conversation (my messages, Claude's answers, files Claude has read) is counted in tokens and fills the context, which has a size limit. `/clear` clears the conversation context so you can start a new topic from scratch.
- **Design analogy:** Like the canvas of an artboard: everything you put on it takes up space, and `/clear` is starting with an empty frame.
- **Example:** `/clear` before a new, unrelated task

### Tools (Bash, Read, Edit, Write)
The "hands" Claude uses to act. Each step on screen is labeled with the tool's name and what it's applied to:
- **Bash:** runs a command in the terminal (e.g. `git status`, `date`).
- **Read:** opens a file and reads its contents; changes nothing.
- **Edit:** changes a fragment of an existing file (replaces old text with new).
- **Write:** creates a new file or overwrites a whole file.
- **Design analogy:** Like the tools in Figma's toolbar (Move, Frame, Text, Pen): the label tells you what kind of action is happening before you look at the details.
- **Example:** `Bash(date +%F)` (check today's date) / `Read(JOURNAL.md)` (open the journal)

---

## Web development

### API
The agreed set of "windows" through which the frontend can ask the backend for something: which addresses exist, what to send and what comes back. The frontend doesn't need to know how the backend works inside.
- **Design analogy:** A restaurant menu: it lists what you can order, without showing how the kitchen makes it.
- **Example:** `GET /api/trade-default/EURUSD` in the deal ticket demo

### ARIA attributes
HTML attributes starting with `aria-` that tell assistive technology, such as screen readers, what an element is or what state it's in, when the HTML alone doesn't say it.
- **Design analogy:** Like annotations in a handoff file that explain states and roles the developer can't see in the static mockup.
- **Example:** `aria-pressed="true"` on the selected Buy button; `aria-hidden="true"` on the ▲ arrow so the screen reader skips it (PRD, section D)

### Assertion
One check inside a test: "I expect this value to be exactly that one". If it isn't, the test fails and shows both values side by side. `equal` compares simple values; `deepEqual` compares whole objects field by field.
- **Design analogy:** One line of a QA checklist: "the button is 48 px high", either true or false.
- **Example:** `assert.equal(median([0.5, 0.8, 0.5, 0.5, 3.0]), 0.5)`

### Automated test
A small program that checks another program: for given input it expects a specific result. A computer runs it in seconds, the same way every time, so you can rerun all tests after every change and catch a regression straight away.
- **Design analogy:** Like visual regression testing for components, or a QA checklist that ticks itself off.
- **Example:** `projects/deal-ticket/test/tradeDefault.test.js`

### Backend
The part of the application that runs on the server: business logic, calculations, validation and access to data. The user never sees it directly.
- **Design analogy:** The kitchen in a restaurant: guests only see the dish.
- **Example:** `projects/deal-ticket/backend/tradeDefault.js` (calculates the Trade default)

### Browser cache and hard refresh
The **browser cache** is the browser's local store of downloaded files (e.g. JavaScript), kept so pages load faster. Because of it, after a code change the browser may still show the old version. A **hard refresh** reloads the page and skips the cache.
- **Design analogy:** Like a stale thumbnail of a Figma file: the file has changed, but the preview still shows the old version until it's regenerated.
- **Example:** Cmd + Shift + R in Chrome on a Mac

### Build
The preparation step before an app can start on a server: downloading dependencies and, in bigger projects, bundling or compiling the code. On a hosting service it's set as the Build Command and runs on every deploy.
- **Design analogy:** Like exporting assets and packaging the handoff before developers can use the design.
- **Example:** Build Command `npm ci` for the deal ticket on Render

### Business logic
The rules and calculations that make the application do its actual job, as opposed to receiving requests or storing data. It's worth keeping it in a separate file, so it can be changed and tested without touching the rest.
- **Design analogy:** Like the design principles behind a product: they decide what happens, whatever tool or screen you apply them in.
- **Example:** `backend/tradeDefault.js` calculates the Trade default from trade history (most frequent side, median size, SL and TP).

### Chrome DevTools Protocol (CDP)
The channel Chrome DevTools use to talk to the browser. A script can use it too: open a page, click, read what's on the screen, simulate a slow or missing network and take screenshots. That makes it possible to check states that only last a few seconds.
- **Design analogy:** Like a prototype that clicks through itself and records every screen, instead of you clicking it by hand each time.
- **Example:** The check of the deal ticket system states: a script clicks "Place order" five times on "Slow 3G" and confirms that only one order was saved.

### Cold start
The slow first response from a server that had gone to sleep. Free hosting plans switch apps off after a quiet period and start them again on the next visit, which can take up to a minute.
- **Design analogy:** Like opening a huge Figma file you haven't touched for weeks: the first load takes a while, after that it's fast.
- **Example:** The deal ticket on Render sleeps after 15 minutes; the page shows "Starting the demo server…" if the first load takes longer than 3 s.

### Contrast ratio
How much lighter the lighter of two colours is, from 1:1 (identical) to 21:1 (black on white). WCAG AA requires at least 4.5:1 for normal text and 3:1 for large text. It's calculated from relative luminance, not judged by eye.
- **Design analogy:** The same check a contrast plugin does in Figma, as a number you can test.
- **Example:** White text on the old Sell red `#e5484d` was 3.91:1 (fails). On `#c9363b` it's 5.15:1 (passes).

### Data access layer
The one part of the application that reads and writes the database. The rest of the code asks it for data instead of opening files itself, so if the database ever changed (e.g. to PostgreSQL), only this layer would need to change.
- **Design analogy:** Like a single source of truth in a component library: every file links to it, so a change is made in one place.
- **Example:** `backend/db.js` with `getInstruments()`, `getTrades()` and `addOrder()`

### Database
The place where an application stores data permanently. Usually a dedicated program (e.g. PostgreSQL); in the demo it's just JSON files.
- **Design analogy:** The pantry: ingredients are stored there and the kitchen fetches them when needed.
- **Example:** `projects/deal-ticket/data/trades.json`

### Dependency
Someone else's ready-made code that your project uses, e.g. a library. Listed in `package.json` and downloaded with `npm install`.
- **Design analogy:** A component library you link to your file instead of drawing every button yourself.
- **Example:** `express` in the deal ticket demo (its only dependency)

### Deploy
Publishing an application so it runs on a server on the internet, not just on your own computer. A deploy usually means: download the code, install dependencies (build) and start the server.
- **Design analogy:** Like going from a prototype you click through locally to a live product that anyone with the link can open.
- **Example:** Publishing the deal ticket demo on Render

### Design token
A named design decision (a colour, spacing, radius) stored once and used everywhere by name instead of by value. In CSS these are often custom properties like `--sell`. Splitting a token by role (text vs fill) lets you fix one use without breaking another.
- **Design analogy:** Exactly the same as variables or styles in Figma.
- **Example:** `--sell` (red for text on dark backgrounds) and `--sell-fill` (darker red for filled buttons) in `frontend/styles.css`

### Disabled state
A state of a button or field in which it can't be used: it doesn't react to clicks and looks muted. In HTML it's the `disabled` attribute. It's used when an action doesn't make sense yet, and the label should say what to do to unlock it.
- **Design analogy:** The disabled variant of a button component in a design system.
- **Example:** `<button type="submit" id="submit" class="submit" disabled>Choose Buy or Sell</button>` in `frontend/index.html`

### Endpoint
One specific address in an API, together with its HTTP method, e.g. `GET /api/instruments`. Each endpoint does one job.
- **Design analogy:** One item on the menu.
- **Example:** `app.get('/api/instruments', ...)` in `server.js`

### Environment variable
A named setting that the operating system or hosting service passes to a program from the outside, instead of it being written into the code. In Node.js you read it with `process.env.NAME`. Useful for things that differ between your laptop and the server, such as the port or passwords.
- **Design analogy:** Like a design token whose value depends on the theme: the component refers to `color.background`, and light or dark mode decides the actual color.
- **Example:** `const PORT = process.env.PORT || 3000;` in `backend/server.js` (Render sets `PORT`, on your laptop it falls back to 3000)

### Event listener
A function "attached" to an event, such as a click, a dropdown change or a form submit. The function doesn't run on its own: the browser calls it when that event happens.
- **Design analogy:** An interaction in a Figma prototype: "On click → Navigate to…".
- **Example:** `els.instrument.addEventListener('change', onInstrumentChange);` in `frontend/app.js`

### Express
A popular, small Node.js library for building servers and APIs. It lets you say in one line: "when someone asks for this address, do this".
- **Design analogy:** A ready-made screen template: you only fill in what's specific to your project.
- **Example:** `const app = express();`

### fetch
A built-in browser function that sends an HTTP request to the server and waits for the response. This is how the frontend talks to the API.
- **Design analogy:** The waiter carrying an order to the kitchen and bringing back the dish.
- **Example:** `fetch('/api/instruments')`

### Fieldset
An HTML element that groups form fields. Setting `disabled` on it disables every field inside at once.
- **Design analogy:** Like locking a whole group of layers in Figma instead of each layer separately.
- **Example:** `<fieldset id="fields" disabled>` in `index.html`; `app.js` locks it while the app is loading and while an order is being sent.

### Frontend
The part of the application that runs in the browser and that the user sees and clicks: HTML (structure), CSS (look) and JavaScript (behaviour).
- **Design analogy:** The screens from your Figma file, but working: wireframe (HTML), visual style (CSS) and prototype interactions (JavaScript).
- **Example:** `projects/deal-ticket/frontend/index.html`

### Function
A named, reusable piece of code that does one job. It can take inputs (parameters) and give back a result. You don't need to remember every function: its name usually says what it does, and you can search for it with Cmd + F or Cmd + Shift + F in the editor.
- **Design analogy:** A component: designed once, given a clear name, and used wherever it's needed.
- **Example:** In the deal ticket demo, `applySuggestion()` in `frontend/app.js` fills in the form, and `calculateTradeDefault()` in `backend/tradeDefault.js` calculates the suggestion.

### Function call
Running a function by writing its name with brackets, e.g. `renderPrices()`. A function can call other functions, so one call can start a whole chain in a set order. To follow the logic, start from the entry point and read which function calls which.
- **Design analogy:** Like a user flow: one screen leads to the next in a defined order, and you read it from the starting screen.
- **Example:** `init()` → `onInstrumentChange()` → `renderPrices()`, `fetchTradeDefault()`, `renderSuggestion()`, `setDrawer(true)` in `frontend/app.js`

### Headless browser
A real browser (e.g. Chrome) running without a visible window, controlled from the terminal. Useful for screenshots and automated checks of how a page really renders.
- **Design analogy:** Like exporting a frame to PNG without opening the file in the app.
- **Example:** `Google Chrome --headless=new --screenshot=kolor.png http://localhost:3000`, plus a greyscale version to check the Buy/Sell arrows

### Hosting
A service that rents you a computer (server) on the internet that runs your application around the clock. Free plans usually have limits, e.g. the app goes to sleep when nobody uses it and files written by it aren't kept.
- **Design analogy:** Like renting a gallery space to show your work: you bring the exhibits, the gallery provides the walls, light and opening hours.
- **Example:** Render (free Web Service plan) for the deal ticket demo

### HTTP method (GET, POST)
The type of request sent to the server. **GET** means "give me data" and changes nothing; **POST** means "here is new data, save it".
- **Design analogy:** The difference between viewing a file (GET) and adding a comment to it (POST).
- **Example:** `GET /api/instruments` / `POST /api/orders`

### HTTP status code
A number the server sends back with every response to say how it went: **200** OK, **201** created, **400** bad request (e.g. a validation error), **404** not found, **409** conflict (the request clashes with the current state, e.g. the price moved beyond the slippage tolerance).
- **Design analogy:** Like the states of a component: default, success, error, empty. Each one needs its own design.
- **Example:** `/api/trade-default/USDJPY` returns `404`, so the drawer shows an empty state.

### Idempotency
An operation is idempotent when doing it twice has the same effect as doing it once. For orders, it means a repeated request (e.g. after a lost reply) doesn't create a second order. The usual tool is an idempotency key: a unique id per attempt, which the server saves only once.
- **Design analogy:** Like "Publish library" in Figma: clicking it twice doesn't publish two copies of the same components.
- **Example:** Backlog item B2 in the deal ticket PRD: after a dropped connection, "Try again" could save the same order twice; an `idempotencyKey` would prevent it.

### JavaScript
The programming language of web pages: it makes them interactive (reacting to clicks, fetching data, changing content). **Note:** Java is a completely different language. Only the names are similar, for historical marketing reasons.
- **Design analogy:** What turns a static mockup into a clickable prototype.
- **Example:** `projects/deal-ticket/frontend/app.js`

### JSON
A text format for storing and sending data as "key: value" pairs and lists. Readable for both people and programs, and the most common format for API responses.
- **Design analogy:** Like design tokens exported to a file: structured, named values.
- **Example:** `{ "symbol": "EURUSD", "side": "buy", "size": 1 }`

### Live region (role="status", role="alert")
A part of the page whose changes a screen reader reads out without the user moving there. `role="status"` waits for a pause in what the reader is saying; `role="alert"` interrupts, so it's for errors. The element must already be on the page before its text changes, or readers may miss it.
- **Design analogy:** Like a toast notification, but for people who don't see the screen.
- **Example:** `#wake` (role="status") for "Starting the demo server…" and `#error` (role="alert") for "Your order was not placed" in `index.html`.

### localhost and port
**localhost** is the address of your own computer. A **port** is the number of a "door" on it where a specific program listens. `localhost:3000` means "the program on my computer that listens on door 3000".
- **Design analogy:** The building address (localhost) and the office number inside it (port).
- **Example:** http://localhost:3000

### LTS (Long-Term Support)
A version of a program (e.g. Node.js) that is guaranteed to receive fixes for a long time, usually a few years. It's the safe choice for servers and CI. Versions in between get new features first, but are supported only briefly.
- **Design analogy:** Like the stable release of a design system, as opposed to the beta branch with the newest components.
- **Example:** `node-version: 24` in `.github/workflows/test.yml`

### Median and mode
Simple statistics used in the demo as a heuristic (a rule of thumb). **Mode** is the most frequent value. **Median** is the middle value after sorting; unlike an average, a single unusual value doesn't skew it.
- **Design analogy:** In user research, the mode is the answer most people gave, and the median tells you what a typical user does, even if one person is extreme.
- **Example:** Sizes 0.2, 0.2, 0.2, 0.3, 1.5 → median 0.2 (the 1.5 doesn't change it)

### Middleware
A function the server runs on every request before it reaches the right endpoint. Each middleware does one preparatory job, such as reading JSON or serving files, and then passes the request on.
- **Design analogy:** Like the steps a design goes through before review: a spellcheck and a contrast check, applied the same way to every file.
- **Example:** `app.use(express.json())` (reads the JSON body into `req.body`) and `app.use(express.static(...))` (serves the frontend files) in `server.js`

### Network throttling
Deliberately slowing down or cutting off the network in the browser, to see how a page behaves on a weak connection. In Chrome DevTools it's in the Network tab (e.g. "Slow 3G", "Offline").
- **Design analogy:** Like checking a design on a cheap phone in sunlight, not only on your calibrated monitor.
- **Example:** "Offline" before placing an order shows "We couldn't reach the server. Your order was not placed." and, after a few seconds, "Prices paused, reconnecting…".

### Node.js
A program that runs JavaScript outside the browser. It's the same JavaScript engine that runs in the browser (V8 from Chrome), just started directly on the computer. That's why you can write a backend in it, in the same language as the frontend.
- **Design analogy:** Like being able to use the same design tokens both in Figma and in code: one language, two places.
- **Example:** `node backend/server.js`

### node_modules
The folder where `npm install` puts downloaded dependencies. It can be large and anyone can recreate it, so it's listed in `.gitignore` and never committed.
- **Design analogy:** Like exported assets: you don't keep them in version history when you can regenerate them from the source file.
- **Example:** `node_modules/` in `.gitignore`

### npm
The package manager for Node.js: it downloads libraries from the public npm registry and runs project scripts.
- **Design analogy:** Like the Figma Community plugin library, with a manager that installs exactly the versions you need.
- **Example:** `npm install` / `npm start`

### npm ci
Installs dependencies exactly as recorded in `package-lock.json`, starting from an empty `node_modules`. Unlike `npm install`, it never changes the lock file, so CI uses exactly the same versions as your computer.
- **Design analogy:** Like opening a file with library versions pinned, instead of accepting whatever updates are available today.
- **Example:** The "Install dependencies" step in `.github/workflows/test.yml`

### npm scripts (npm test)
Named shortcuts for commands, written in the `scripts` section of `package.json`. `npm start` and `npm test` are standard names, so anyone (or CI) knows how to start or test a project without reading its documentation.
- **Design analogy:** Like a saved export preset: one name, always the same settings.
- **Example:** `"test": "node --test"` in `package.json`

### null
A special value meaning "deliberately empty, nothing chosen". It's different from a default value: `null` says openly that no decision has been made yet, instead of making one on the user's behalf.
- **Design analogy:** A radio group with no option preselected, so the user has to choose consciously.
- **Example:** `side: null` in `state` in `frontend/app.js` (no direction until the user picks Buy or Sell)

### Outlier
A value that is very different from the rest, e.g. a single unusually large trade. It can skew an average, which is why the Trade default uses the median.
- **Design analogy:** One participant in a usability study who behaves completely differently from everyone else.
- **Example:** Trade T-016: GBP/USD 3.0 lots, when the others are 0.5 to 0.8

### package.json and package-lock.json
**package.json** is the project's "ID card": its name, start command and list of dependencies. **package-lock.json** records the exact versions that were installed, so everyone gets the same ones. Both are committed.
- **Design analogy:** package.json is the list of libraries a file uses; package-lock.json pins their exact versions.
- **Example:** `"start": "node backend/server.js"` in `package.json`

### prefers-reduced-motion
A CSS media query that tells you the user asked their system for less motion (e.g. because animation makes them dizzy). The page can then show a still version instead of an animation.
- **Design analogy:** Like a "reduce motion" variant of a component in the design system.
- **Example:** In `styles.css` the progress bar of the wake-up message slides; with `prefers-reduced-motion: reduce` it stands still.

### Production
The live version of an app that real users open, as opposed to the version on your own computer (local) used for development and testing. Changes reach production only after they've been checked.
- **Design analogy:** The published product, as opposed to work-in-progress files in your drafts.
- **Example:** https://deal-ticket.onrender.com (production) vs http://localhost:3000 (local)

### Pure function
A function that only takes data in and gives a result back. It doesn't read files, doesn't know about HTTP and changes nothing outside itself, so the same inputs always give the same result. That makes it easy to test and to reuse.
- **Design analogy:** Like a component in a design system: the same props always give the same look, wherever you place it.
- **Example:** `calculateTradeDefault(instrument, trades, price)` in `backend/tradeDefault.js`

### Radio group (role="radio")
A set of options where exactly one can be chosen. In HTML it's either native `<input type="radio">` or buttons with `role="radiogroup"` / `role="radio"` and `aria-checked`. Screen readers announce "radio button, 1 of 2, selected", and users expect the arrow keys to move between options.
- **Design analogy:** A segmented control: picking one option automatically deselects the other.
- **Example:** The Buy/Sell toggle in `frontend/index.html`. `aria-pressed` would be wrong here, because it's for independent toggles.

### Regression
A bug where something that used to work stops working after a change. A **regression test** checks, after a fix, that the rest of the app still works, not only the fixed part.
- **Design analogy:** You fix the spacing in one component, and it breaks the layout on three screens that use it.
- **Example:** After the direction fix, placing an order to check it is still accepted.

### Request and response
A **request** is a message the frontend (or curl) sends to the server: an address, an HTTP method and sometimes data. A **response** is what the server sends back: a status code and usually data in JSON. Every interaction with an API is one request and one response.
- **Design analogy:** Like a design request and a delivered mockup: one side asks, the other answers.
- **Example:** Request `GET /api/trade-default/XAUUSD` → response `200` with `{ "side": "buy", "size": 0.2, ... }`

### Roving tabindex
A keyboard technique for groups like radio buttons or toolbars: only one item in the group is reachable with Tab (`tabindex="0"`), the rest have `tabindex="-1"`, and the arrow keys move focus inside the group. Tab moves in or out of the whole group in one step.
- **Design analogy:** Like a component group in a prototype that you enter once and then move around with arrows, instead of tabbing through every layer.
- **Example:** PRD backlog item B1: only the selected Buy or Sell button should be in the Tab order.

### Screen reader
Software that reads the screen aloud (or on a braille display) for blind and low-vision people. It reads the accessible name, role and state of each element, so the HTML and ARIA have to describe them correctly. On a Mac it's VoiceOver (Cmd + F5).
- **Design analogy:** A user who experiences your design only through its layer names and annotations, never the visuals.
- **Example:** VoiceOver reads the Buy button as "Buy, radio button, selected" and skips the ▲ because of `aria-hidden="true"`.

### Server
A program that waits for requests and answers them. During development it runs on your own computer (localhost); in production it runs on a computer in a data center.
- **Design analogy:** A receptionist who waits for visitors and directs each one to the right place.
- **Example:** `npm start` → "Deal Ticket demo running at http://localhost:3000"

### State
What the application "remembers" right now: what's selected, what was fetched, what's shown. The screen is drawn from the state. A common bug is state that isn't reset when the context changes, such as old form values after switching the instrument.
- **Design analogy:** The current variant and properties of a component: change them and the component looks different.
- **Example:** `const state = { instruments: [], side: 'buy', suggestion: null };` in `frontend/app.js`

### Test case and edge case
A **test case** is one concrete rule to check: given this input, expect that result. An **edge case** is a situation at the edges of what's normal, such as no data, a single extreme value or an empty list. Edge cases matter most, because that's where a good and a bad implementation give different results.
- **Design analogy:** Testing a component with the longest label, an empty state and an error, not only with the ideal data from the mockup.
- **Example:** "USD/JPY has no history → no suggestion" and "one 3.0 lot trade doesn't change the median" in `test/tradeDefault.test.js`

### Test runner (node:test)
A program that finds test files, runs them and reports what passed and what failed. Node.js has one built in (`node:test`), so no extra dependency is needed. `node --test` automatically looks for files such as `*.test.js` or anything in a `test/` folder.
- **Design analogy:** Like the person running a usability session: they follow the script, note each result and write the summary.
- **Example:** `npm test` → `ℹ pass 9` / `ℹ fail 0`

### Timeout
A limit on how long a program waits for something, e.g. a server's reply. After that it stops waiting and reports an error. In the browser, `AbortSignal.timeout(ms)` passed to `fetch` does it.
- **Design analogy:** Like the time box of a meeting: when it's up, you stop and decide what to do next instead of waiting forever.
- **Example:** `LOAD_TIMEOUT_MS = 90000` in `app.js`: after 90 s without instruments, the loading error with "Try again" appears. Orders have no timeout on purpose, so "not placed" is never a guess.

### Validation (client and server)
Checking that data makes sense, e.g. a stop loss below the price for a Buy order. In the **frontend** it gives quick feedback to the user; in the **backend** it protects the data, because anyone can bypass the browser and send a request directly.
- **Design analogy:** Inline form errors (frontend) vs. final approval before release (backend): the first helps the user, the second guarantees quality.
- **Example:** `400 {"errors":["Stop loss must be below the entry price"]}`

### WCAG (Web Content Accessibility Guidelines)
The international standard for web accessibility, divided into numbered success criteria at levels A, AA and AAA. Level AA is the usual target.
- **Design analogy:** Like a design system's accessibility rules, but shared by the whole web and often required by law.
- **Example:** SC 1.4.1 Use of Color: Buy and Sell can't differ only in colour, so v2 adds ▲ and ▼ arrows. SC 1.4.3: text contrast at least 4.5:1.

---

## Trading

### Bid/ask
Every instrument has two prices. **Bid** is the price at which you can sell; **ask** is the price at which you can buy. Ask is always a little higher than bid. That's why a Buy order opens at the ask and a Sell order opens at the bid.
- **Design analogy:** Like a currency exchange booth showing two rates: "we buy" and "we sell". You always get the less favourable one.
- **Example:** `GET /api/instruments` returns `"bid": 1.08493, "ask": 1.08503` for EUR/USD; the Bid and Ask boxes above the Buy/Sell toggle show them live.

### ESMA and retail client
**ESMA** (European Securities and Markets Authority) is the EU regulator for financial markets. A **retail client** is an individual trading their own money, as opposed to a professional client. ESMA rules protect retail clients, for example by capping leverage on CFDs.
- **Design analogy:** Like platform guidelines (iOS Human Interface Guidelines) that you have to follow to ship to that audience at all.
- **Example:** The PRD uses ESMA retail limits: 30:1 for major currency pairs and 20:1 for gold.

### Leverage
Lets you open a position bigger than the money you put down. With 30:1 leverage, 1 USD of margin controls 30 USD of position. It multiplies profits and losses alike.
- **Design analogy:** Like a component used across 30 screens: one change has 30 times the effect, for better or worse.
- **Example:** 1 lot of EUR/USD is worth 108,500 USD; at 30:1 it needs 3,616.67 USD of margin.

### Lot
The unit of position size. A standard lot in forex is 100,000 units of the base currency (e.g. 100,000 EUR for EUR/USD), so 0.5 lots is half of that. For gold, one lot is usually 100 ounces.
- **Design analogy:** Like a grid unit (e.g. 8 px): you don't size elements in arbitrary numbers, but in multiples of an agreed base unit.
- **Example:** The "Size (lots)" field and `"size": 1.0` in `data/trades.json`

### Margin
The money the broker sets aside from your account to keep a position open. It isn't a fee: it comes back when you close the position. Required margin = position value ÷ leverage.
- **Design analogy:** Like a deposit when you rent equipment for a photo shoot: you get it back, but you can't spend it in the meantime.
- **Example:** Gold, 1 lot at 2330.40 with 20:1 leverage: 100 × 2330.40 ÷ 20 = 11,652.00 USD (PRD, story A2)

### Pip
The standard unit for small price moves. For most currency pairs it's the 4th decimal place (0.0001); for pairs with the Japanese yen it's the 2nd (0.01). For gold, brokers use different conventions; the demo uses 0.1. Stop loss and take profit distances are usually given in pips, because a number like "20 pips" means the same thing whatever the price.
- **Design analogy:** Like a nudge step in Figma (1 px or 10 px with Shift): a fixed unit of movement that makes distances easy to compare.
- **Example:** `"pipSize": 0.0001` for EUR/USD in `data/instruments.json`; `tradeDefault.js` multiplies `stopLossPips × pipSize` to turn pips into a price.

### Requote
When the price moves too much between sending an order and filling it, the platform doesn't fill it. Instead it shows the new price and asks whether you accept it.
- **Design analogy:** Like a quote from a print shop that changed because paper got more expensive: they ask you before printing, not after.
- **Example:** Buy EUR/USD requested at 1.08500 with a 2 pip tolerance; the server ask is 1.08530 (3 pips worse), so the API answers `409` with the new price (PRD, story C2).

### Slippage
The difference between the price you saw on screen when you placed the order and the price at which the server actually accepted it. It happens because the price keeps moving between the moment you click and the moment the order is executed. Slippage can work against you or in your favour.
- **Design analogy:** Like a handoff where the developer builds from a newer version of the file than the one you reviewed: what you saw and what you got differ slightly, because things changed in between.
- **Example:** The deal ticket shows an ask of 1.08588 for EUR/USD, but the order is accepted at 1.08594 (0.6 pip worse). The screen refreshes prices every 2 seconds, while `server.js` uses its own current price as `entryPrice`.

### Spread
The difference between the ask and the bid price. It's the hidden cost of every trade: when you buy and sell immediately, you lose the spread.
- **Design analogy:** Like the gap between two adjacent elements: small, but always there, and you have to account for it.
- **Example:** `"spread": 0.0001` for EUR/USD in `data/instruments.json`, so 1 pip; `server.js` calculates bid and ask as the mid price minus and plus half of the spread.

### Stop loss (SL)
A price at which a losing position is closed automatically, to limit the loss. For a Buy it's below the entry price; for a Sell it's above.
- **Design analogy:** Like a time box in a design sprint: you decide upfront when to stop, so you don't sink more into an idea that isn't working.
- **Example:** The "Stop loss" field; `"stopLossPips": 20` in `data/trades.json`. If it's on the wrong side, the API answers `400 "Stop loss must be below the entry price"`.

### Take profit (TP)
A price at which a winning position is closed automatically, to lock in the profit. For a Buy it's above the entry price; for a Sell it's below.
- **Design analogy:** Like a definition of done: you agree upfront when the result is good enough to ship, instead of polishing forever.
- **Example:** The "Take profit" field; `"takeProfitPips": 40` in `data/trades.json`, which the Trade default turns into a price such as `1.08903`.
