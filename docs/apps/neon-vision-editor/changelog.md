---
head:
  - - meta
    - property: og:image
      content: https://apps-h3p.com/media/neon/neon-v1.4-hero.webp
  - - meta
    - name: twitter:image
      content: https://apps-h3p.com/media/neon/neon-v1.4-hero.webp
---

Distribution: [App Store](https://apps.apple.com/app/neon-vision-editor/id6758950965) · [GitHub Releases](https://github.com/h3pdesign/Neon-Vision-Editor/releases). Releases may differ by channel.

# Neon Vision Editor Changelog

_Source: GitHub Releases for [Neon Vision Editor](https://github.com/h3pdesign/Neon-Vision-Editor). Last synced on December 22, 2026._

## v2.6.2 (published December 22, 2026)

Release link: [GitHub Release v2.6.2](https://github.com/h3pdesign/Neon-Vision-Editor/releases/tag/v2.6.2)

- On the Mac the sidebars stay with every new tab and file, and a new tab shows the project and its Markdown cards at once.
- The project sidebar no longer keeps the Mac busy while it sits idle.
- On iPhone in landscape each sidebar can be closed again, and you can switch between them.
- Opening a folder in the project sidebar also opens its subfolders, so two levels show at once.
- With Line Wrap on, Up and Down Arrow move to the next numbered line. Settings > Editor can change it back.
- Stacked Markdown cards start narrower, and the Mac editor's first line sits a little lower.
- Settings > Updates now controls the Mac updater: the automatic check and its interval take effect, and a new option downloads and installs updates automatically.
- The Mac editor scrolls as far per mouse wheel step as the Markdown preview.
- Pasting into a new, empty tab leaves the cursor and the view at the top of the pasted text.
- On the Mac, opening a new tab or a file no longer hides the sidebars. A file opened from the project sidebar or a Markdown card shows its tab with toolbar and sidebars at once, instead of a blank window while it loads.

## v2.6.0 (published December 21, 2026)

Release link: [GitHub Release v2.6.0](https://github.com/h3pdesign/Neon-Vision-Editor/releases/tag/v2.6.0)

- Tabs on iPhone and iPad look like the Mac's, and the iPad toolbar sits at the top in Liquid Glass.
- The Mac keeps earlier versions of each file you save, so you can compare or restore them.
- A path bar above the Mac editor shows the project folders, the file and the symbol at the caret.
- The Mac Services menu can open selected text from any app in a new tab, and open selected files and folders from Finder.
- Shortcuts, Spotlight and Siri can format JSON, and on the Mac open files or text in a new tab.
- Settings > Shortcuts on the Mac covers 13 more menu commands, and a Record button sets a shortcut by pressing it.
- Tools > Browse File History… compares an earlier version with the current text, restores it, or opens it in a new tab. The Mac keeps up to 50 versions of each file.
- Click a folder in the path bar to open its files, or the symbol to jump to another one. View > Show Path Bar turns it off.
- Window > Merge All Windows gathers every editor window into one window with tabs.
- On iPad the tab bar collapses while you scroll, and the toolbar is a Liquid Glass capsule beside the tabs until you expand it.

## v2.5.4 (published December 19, 2026)

Release link: [GitHub Release v2.5.4](https://github.com/h3pdesign/Neon-Vision-Editor/releases/tag/v2.5.4)

- Changing one color of a custom theme keeps its background and text colors.
- Double-click selects the whole word on the Mac, and the text stays in place while you type and delete.
- Files with one very long line open on iPhone and iPad without crashing the app.
- Theme settings have a Color Intensity option: Dimmed is the familiar look, Vibrant shows colors at full strength.
- The Mac editor has the Apple spell checker in Edit > Spelling and Grammar.
- The system font picker on iPhone and iPad can offer fonts that you installed with other apps.
- Changing one color of a custom theme no longer turns the background and text into dark mode colors. Each color you pick is saved on its own.
- Colors you pick yourself appear as picked in the editor, and the color settings show the colors the editor really uses.
- Double-clicking a word in the Mac editor selects the whole word, also when the pointer moves a little or sits near the edge of the line. Dragging after a double click extends the selection word by word (#1312).
- The text in the Mac editor stays in place while you type or delete, also in files with long wrapped lines (#1310).

## v2.5.3 (published December 18, 2026)

Release link: [GitHub Release v2.5.3](https://github.com/h3pdesign/Neon-Vision-Editor/releases/tag/v2.5.3)

- Project cards no longer slow the app down while they prepare previews for a large project, for example at launch.
- The editor stays responsive while project cards load, even in a project with over 1,500 Markdown files.
- The project card grid fills in without redrawing the editor window every few moments.
- Project cards are sorted and grouped into folder sections in the background, not on the main thread.
- While a large project loads, card list updates come further apart the longer preparation takes, up to 2 seconds.
- The first project cards still appear right away, and the full list shows as soon as preparation finishes.
- Preparing project card previews no longer re-sorts the whole card list on the main thread and re-renders the editor window every 150 ms.
- Development version 2.5.3 (build 1225): project card preparation sorts and groups cards in the background and spaces out list updates (up to every 2 seconds), so a project with over 1,500 Markdown files no longer stalls the window at launch.

## v2.5.2 (published December 18, 2026)

Release link: [GitHub Release v2.5.2](https://github.com/h3pdesign/Neon-Vision-Editor/releases/tag/v2.5.2)

- On the Mac, Editor > Transform has Convert to Uppercase and Convert to Lowercase, for the selection or the caret line.
- On the Mac, the end of a document stays reachable after pasting text that wraps over several lines.
- On the Mac, dictation and input-method text appear at the insertion point, not a line higher behind the text above.
- On the Mac, MeierScript and run-console scripts in the GitHub build can write to /tmp again.
- On the Mac, a Markdown Formatting menu in the window toolbar holds the formatting commands for Markdown documents.
- On the Mac, the floating Markdown formatting bar is off by default; turn it on from the toolbar menu or in Settings.
- In the App Store build, scripts still write only to the script's folder or another folder opened in the editor; its sandbox doesn't allow `/tmp`.
- On the Mac, the scroll area grows to every wrapped row instead of stopping a few lines short of the document end (#1269).
- On the Mac, composed dictation and input-method text are drawn on the caret line over the editor background, so the text after the insertion point no longer shows through (#1268).
- On the Mac, the floating Markdown formatting bar keeps its full width after expanding instead of showing only Bold and Italic, and the collapsed bar sits at the editor's trailing edge again.

## v2.5.1 (published December 17, 2026)

Release link: [GitHub Release v2.5.1](https://github.com/h3pdesign/Neon-Vision-Editor/releases/tag/v2.5.1)

- The Markdown preview uses Apple's swift-markdown parser, so nested lists, quotes and code render like on GitHub.
- The Markdown preview renders footnotes, GitHub alerts such as Note and Warning, and YAML front matter.
- Links in the Markdown preview work: #heading links scroll, and links to local Markdown files open in a tab.
- Check a task by clicking its box in the Markdown preview, or with Shift-Command-X in the editor.
- Paste or drop an image into a saved Markdown document to store it in an assets folder and insert its link.
- Markdown > Format Table aligns a table's columns, and on the Mac, Tab and Shift-Tab move between its cells.
- Export the Markdown preview as an HTML file, on the Mac and on iPhone and iPad.
- Pasting a URL over selected text in Markdown creates a link.
- Selecting text in a Markdown document shows its word count and reading time in the status bar.
- Quick Look for Markdown shows code blocks, nested and task lists, quotes, tables and front matter instead of plain paragraphs.

## v2.4.3 (published December 15, 2026)

Release link: [GitHub Release v2.4.3](https://github.com/h3pdesign/Neon-Vision-Editor/releases/tag/v2.4.3)

- On the Mac, File > Reopen Closed Tab (Shift-Command-T) brings back the files you closed, most recent first.
- On the Mac, Editor > Bookmarks marks lines with Command-F2, and F2 and Shift-F2 jump between them.
- On the Mac, Expand Selection (Control-Shift-Command-Right Arrow) grows a selection from word to brackets, line and document.
- On the Mac, a column guide at 80, 100 or 120 characters shows where long lines begin (Settings > Editor).
- Unsaved tabs show their first line of text as the title, so scratch tabs for SQL, scripts and notes are easy to tell apart.
- Rename an unsaved tab without saving a file, with File > Rename Tab… on the Mac or the tab's menu on iPhone and iPad.
- On the Mac, a selection over several lines is highlighted as one continuous block, blank lines included.
- Custom tab names are restored with their unsaved documents when the app reopens your session.
- New untitled documents get distinct numbers, such as Untitled 1 and Untitled 2, instead of all being called Untitled 1.
- Shrink Selection (Control-Shift-Command-Left Arrow) steps back through the selections that Expand Selection made.
## v2.4.2 (published December 13, 2026)

Release link: [GitHub Release v2.4.2](https://github.com/h3pdesign/Neon-Vision-Editor/releases/tag/v2.4.2)

- Syntax colors stay readable in every theme, in light and dark appearance.
- Code inside Markdown fenced blocks is highlighted as code, not as headings and lists.
- Save errors, the menu bar status and counts appear in your language, and VoiceOver names the toolbar buttons.
- Hard-to-read theme colors, such as Neon Glow's blue strings, now meet the WCAG AA contrast ratio. Colors you picked are kept.
- In Markdown, list items color only their bullet, and plain prose is no longer colored like front matter.
- On the Mac, the minimap's viewport marker follows the editor when you resize the window or move it to another display.
- In Markdown, lines between ``` or ~~~ fences keep code colors on Mac, iPhone and iPad.
- On iPhone, iPad and Apple Vision Pro, Choose and Reorder Icons is available in every toolbar preset. It switches to Custom, starting from the icons the current preset shows.
- VoiceOver reads the Project Sidebar, Clear Editor, Insert Template, Welcome Tour and More Actions toolbar buttons by name on iPhone and iPad.
- The Couldn't Save Document alert, its messages and its buttons, the Mac menu bar document status, Find in Files hit counts, PDF page counts in Project Previews, and the Terminal output and color well labels are translated.
## v2.4.1 (published December 11, 2026)

Release link: [GitHub Release v2.4.1](https://github.com/h3pdesign/Neon-Vision-Editor/releases/tag/v2.4.1)

- Pasting text copied from Terminal always inserts it, and the editor keeps accepting typing.
- The Mac App Store version now includes the sidebar terminal, running inside the app sandbox.
- The run console shows a script's output while it runs, and Stop also ends processes the script started.
- On the Mac, the sidebar terminal recalls earlier commands with Up and Down Arrow.
- Sending a command after the shell exited starts a new shell, with no Restart needed.
- On the Mac, the sidebar terminal recalls earlier commands with Up and Down Arrow in the command field.
- The run console shows a script's output while it runs, instead of only after it ends.
- The Mac App Store build now includes the sidebar terminal. Like the run console, it runs inside the App Sandbox: it reaches only folders you opened, its home folder is the app container, and it says so below the command field.
- On the Mac, Return in an empty terminal command field sends a blank line, so prompts waiting for Return can be answered.
- On the Mac, pasting a path copied from Terminal inserts the text instead of trying to open it. Copied files from Finder still open as documents.
## v2.4.0 (published December 9, 2026)

Release link: [GitHub Release v2.4.0](https://github.com/h3pdesign/Neon-Vision-Editor/releases/tag/v2.4.0)

- Markdown project cards show titles and excerpts before loading thumbnails.
- Markdown previews use Editor Background until you choose another template.
- Failed local saves offer a retry and recovery options while keeping the original document open.
- On the Mac, the toolbar has the Editor menu, and the menu bar shows when a document needs attention.
- Reveal Current File in Project opens the Files sidebar and scrolls to the selected document.
- Markdown previews use Editor Background by default on Mac, iPhone, and iPad when no theme has been selected.
- The Welcome Tour includes Markdown preview appearance settings.
- On the Mac, Reveal Current File in Project opens the Files sidebar and scrolls to the selected document.
- Failed local saves offer a retry. On Mac you can save a separate copy, and on mobile you can open a recovery copy when one exists.
- The Mac menu bar distinguishes unsaved changes and conflicts from save failures, and shows the save error in the menu.
## v2.3.5 (published December 8, 2026)

Release link: [GitHub Release v2.3.5](https://github.com/h3pdesign/Neon-Vision-Editor/releases/tag/v2.3.5)

- See which project file is active as you switch between editor tabs.
- Jump straight to an open file inside deeply nested project folders.
- Keep the active file visible even when the sidebar's current filter would hide it.
- Opening a file in a project brings its row into view and marks it as selected in the Project sidebar.
- The active file remains visible when it does not match the current sidebar filter.
- No migration required.

## v2.3.4 (published December 7, 2026)

Release link: [GitHub Release v2.3.4](https://github.com/h3pdesign/Neon-Vision-Editor/releases/tag/v2.3.4)

- Typing after a search keeps the caret in place while match highlights update.
- Move selected lines without losing the selection at the end of a file.
- Choose an editor theme during the first-run welcome tour.
- Search results refresh as you edit without jumping to another match.
- The first-run theme chooser previews editor colors before you start editing.
- Moving selected lines preserves selection bounds at EOF, complete LF/CRLF endings, and Unicode text.
- Refreshing search results after an edit updates highlights and replacement targets without moving the caret or scrolling to a match. Explicit Next and Previous commands still navigate matches.
- No migration required. Existing documents and preferences are preserved.
- Development version 2.3.4 (build 1194).
- The localization audit covers both optional and standard welcome-tour pages.
## v2.3.2 (published December 6, 2026)

Release link: [GitHub Release v2.3.2](https://github.com/h3pdesign/Neon-Vision-Editor/releases/tag/v2.3.2)

- On the Mac, a new tab accepts typing and pasting without a click in the editor first.
- Pasting paragraphs with commas keeps them in the text editor.
- Pasting copied files opens them in the window where you pasted them.
- CSV detection recognizes quoted cells with commas and rows with Windows line endings.
- Focus returns to the editor when an unfocused native tab becomes active. An already focused field keeps focus.
- Clipboard file and text actions stay in the window where they started.
- Automatic CSV detection distinguishes ordinary comma-separated prose from tabular rows and recognizes common quoted fields and Windows line endings.
- No migration required.
- Development version 2.3.2 (build 1192).
## v2.3.1 (published December 6, 2026)

Release link: [GitHub Release v2.3.1](https://github.com/h3pdesign/Neon-Vision-Editor/releases/tag/v2.3.1)

- The Mac App Store version now has the run console, so Cmd+R runs your scripts with interpreters installed on the Mac.
- A new Editor Background theme lets the Markdown preview use the same background and colors as your editor.
- On the Mac, Home and End move to the start and end of the line, and Shift-Home and Shift-End extend the selection.
- Reverse Lines, Remove Duplicate Lines and Remove Blank Lines change the whole document when nothing is selected.
- OpenCode Go completions work again, and AI Chat shows the provider's error message when a request fails.
- Sort Lines keeps Windows (CRLF) line endings when it sorts a whole document.
- The Mac App Store version now has the run console. `Cmd+R` runs the current MeierScript, Python, JavaScript, Ruby, Perl, PHP, Lua, R, shell, PowerShell or Swift document with an interpreter installed on the Mac, inside the App Sandbox. Nothing is bundled or downloaded. The terminal in the project sidebar stays in the GitHub version only.
- A new Editor Background theme for the Markdown preview on Mac, iPhone and iPad. It has no background of its own, so the preview shows the same window background as the editor, including translucency, and uses the text and syntax colors of your editor theme. PDF export still prints on white.
- Reverse Lines, Remove Duplicate Lines and Remove Blank Lines in the Editor > Transform menu now change the whole document when nothing is selected, as in the command palette, and the change can be undone. Before, they did nothing without a selection. Selecting the whole document with Cmd+A also works in long files.
- Remove Duplicate Lines keeps blank lines, so paragraphs in Markdown and other text stay separated.
## v2.3.0 (published December 3, 2026)

Release link: [GitHub Release v2.3.0](https://github.com/h3pdesign/Neon-Vision-Editor/releases/tag/v2.3.0)

- A new Transform menu converts text to Title Case, camelCase, snake_case or kebab-case and encodes or decodes Base64 and URLs.
- On the Mac, the Toggle Sidebar button in the toolbar opens the table of contents while the sidebar is hidden.
- On the Mac, an AI suggestion in the middle of a line shows in a bubble below it instead of covering your text.
- Reverse Lines, Remove Duplicate Lines and Remove Blank Lines clean up the selected lines or the whole document.
- On the Mac, HEX colors in JSON, JSONC and JSON5 files show clickable color swatches in the gutter.
- A large file changed by another app reloads even while the Mac is busy.
- A Transform submenu in the Mac Editor menu and new command palette commands convert the selection to Title Case, camelCase, snake_case or kebab-case. Without a selection, the case styles change the word at the caret.
- Base64 Encode and Decode and URL Encode and Decode work on the selection or the current line. Text that is not valid Base64 stays unchanged.
- Reverse Lines, Remove Duplicate Lines and Remove Blank Lines work on the selected lines, or on the whole document from the command palette when nothing is selected. Remove Duplicate Lines keeps the first occurrence of each line in its place.
- On the Mac, the Toggle Sidebar toolbar button has a menu with the table of contents, so you can jump to a heading while the sidebar is hidden ([#1117](https://github.com/h3pdesign/Neon-Vision-Editor/issues/1117)).
## v2.2.7 (published November 24, 2026)

Release link: [GitHub Release v2.2.7](https://github.com/h3pdesign/Neon-Vision-Editor/releases/tag/v2.2.7)

- Line commands such as Join Lines, Delete Line, Toggle Comment and Sort Lines change only the lines you selected. Before, they could rewrite the whole document.
- The Copy button on Markdown preview code blocks works, and single quotes in those code blocks show correctly.
- On the Mac, closing restored tabs no longer quits the app, and folders you expanded in the project sidebar stay expanded when you open a file.
- Toggle Comment (⌘/), Duplicate Line (⌥⇧⌘↓) and Delete Line (⇧⌘K) in the Mac Editor menu and on the iPad keyboard.
- The table of contents sidebar can sit on the right of the editor on the Mac, and its text size can be changed.
- On the Mac, Settings > Layout & Status Bar can place the table of contents sidebar on the right of the editor ([#1087](https://github.com/h3pdesign/Neon-Vision-Editor/issues/1087)).
- Settings > Layout can make the table of contents text smaller or larger, separately from the project navigator, so more of long headings fits ([#1086](https://github.com/h3pdesign/Neon-Vision-Editor/issues/1086)).
- Toggle Comment is in the Mac Editor menu and on the iPad keyboard with ⌘/. It uses the comment syntax of the document's language, such as `#` in Python or `<!-- -->` in HTML.
- Duplicate Line (⌥⇧⌘↓) and Delete Line (⇧⌘K) are in the Mac Editor menu and on the iPad keyboard. They work on the current line or every selected line.
- More files open with the right syntax highlighting: SCSS and Less, `.cxx` and `.hxx`, JSON Lines and GeoJSON, Xcode storyboards, XIBs and entitlements, and Gemfile, Podfile, Brewfile, Fastfile, Containerfile, Pipfile, `.zshenv` and `.editorconfig`.
## v2.2.6 (published November 19, 2026)

Release link: [GitHub Release v2.2.6](https://github.com/h3pdesign/Neon-Vision-Editor/releases/tag/v2.2.6)

- On the Mac, the app no longer quits when a narrow window moves toolbar buttons into the overflow menu.
- On iPhone and iPad, Choose… next to the editor font opens the system font picker, with previews and search.
- On iPhone and iPad, any face of an installed font, such as a bold or a light weight, can be the editor font.
- On iPhone and iPad, the system font picker opens on the editor font you use now.
- On iPhone and iPad, Settings > Editor > Font has a Choose… button that opens the system font picker, with fonts grouped by family, a preview of each and search. Pick any face, such as a bold or a Retina weight, and the editor uses it.
- On the Mac, the app no longer quits when you make a window narrow enough that toolbar buttons move into the overflow menu. This happened on macOS 26 when resizing a window ([#1055](https://github.com/h3pdesign/Neon-Vision-Editor/issues/1055)).
- On the Mac, MeierScript completion offers your own functions and their parameters, even when declared far above the caret. Before, only functions within about 1,200 characters above the caret were found.
- No migration required. Existing documents, sessions, and preferences are preserved.
- Development version 2.2.6 (build 1166).
- Release preparation now updates the README roadmap's Now entry, which still described v1.4.0.
## v2.2.5 (published November 18, 2026)

Release link: [GitHub Release v2.2.5](https://github.com/h3pdesign/Neon-Vision-Editor/releases/tag/v2.2.5)

- On iPhone and iPad, JSON objects and arrays and XML elements can be folded with a tap next to the line number.
- Compare and the Git panel can ignore whitespace, so changes in indentation or spacing alone stay hidden.
- On macOS 14 Sonoma, the app opens again instead of crashing at launch.
- On iPhone and iPad, placing the cursor no longer scrolls the text under your finger.
- With VoiceOver on iPhone and iPad, Fold, Unfold, Fold All and Unfold All are in the Actions rotor.
- On an iPad keyboard, Fold All (⌥⇧⌘←) and Unfold All (⌥⇧⌘→) work as on the Mac.
- On iPhone and iPad, JSON and XML files can fold their structure: tap the chevron next to a line number to fold or unfold a block, or tap the ⋯ marker after a folded line to open it. Fold, Fold All and Unfold All are in the text menu, and on an iPad keyboard Fold (⌥⌘←), Unfold (⌥⌘→), Fold All (⌥⇧⌘←) and Unfold All (⌥⇧⌘→) work as on the Mac. With VoiceOver, the same commands are in the Actions rotor. Folding only hides lines: saving, copying across a fold and undo keep the whole document, and Find or Go to Line open the fold they land in.
- Compare can ignore whitespace: turn on Ignore Whitespace in the compare panel, and lines that differ only in indentation or spacing count as unchanged. JSON exported by two tools with different indentation now highlights only the values that changed. The setting is remembered and works for Compare with Tab, Compare with Disk and the Git panel's change and commit diffs on Mac, iPhone and iPad.
- On the Mac, the integrated terminal starts without a stray `%` line and without a wrapped banner: zsh now gets the panel's real width, and the banner is a short "zsh in &lt;folder&gt;" line with the home folder shown as `~`. iCloud Drive folders show by name instead of their Mobile Documents path.
- On iPhone and iPad, tapping or dragging to place the cursor no longer scrolls the text under your finger, so a second tap on the same line lands where you aim instead of jumping elsewhere ([#1036](https://github.com/h3pdesign/Neon-Vision-Editor/issues/1036), [#770](https://github.com/h3pdesign/Neon-Vision-Editor/issues/770)).
## v2.2.4 (published November 14, 2026)

Release link: [GitHub Release v2.2.4](https://github.com/h3pdesign/Neon-Vision-Editor/releases/tag/v2.2.4)

- On the Mac, JSON objects and arrays and XML elements can be folded, so large files read as an outline.
- Large files stay responsive while you edit and scroll after the first change.
- Find and Go to Line open the folds they land in, and copying across a fold includes the hidden lines.
- In the Mac version from GitHub, the run console shows the folder a script starts in.
- On the Mac, Fold All and Unfold All work from the Editor menu, and a folded block opens with a click on its ⋯ marker.
- On the Mac, JSON5 files with single-quoted strings and XML tags that span several lines fold correctly.
- On the Mac, JSON and XML files can fold their structure: click the triangle next to a line number, or use Editor › Fold (⌥⌘←), Unfold (⌥⌘→), Fold All (⌥⇧⌘←) and Unfold All (⌥⇧⌘→). A folded block keeps its first and closing lines visible with a ⋯ marker you can click to open it. Fold All folds everything below the top level, and opening a block shows its children still folded. Find, Go to Line and other jumps open the folds they land in, and copying a selection across a fold copies the hidden lines too.
- In the Mac version from GitHub, the run console shows the folder a script starts in, so relative paths such as `data.csv` are easy to check. Scripts start in the folder of their file; a document that was never saved starts in the app's own folder. Run Scripts Help explains it.
- Editing a large file no longer makes later scrolling, clicking and typing slower: after the first edit, the editor found positions in the file by reading it from the start each time, and now starts from the nearest of evenly spaced markers instead.
- No migration required. Existing documents, sessions, and preferences are preserved.

## v2.2.3 (published November 13, 2026)

Release link: [GitHub Release v2.2.3](https://github.com/h3pdesign/Neon-Vision-Editor/releases/tag/v2.2.3)

- MeierScript functions complete as calls with their parameters, such as print(string), with the first parameter selected.
- An optional setting lets Return accept the selected suggestion from the completion list, as in Xcode.
- On the Mac, pasting a long text shows it right away instead of an empty editor until you scroll.
- In the Mac version from GitHub, the run console's Output and Errors panes can be resized by dragging the divider between them.
- Console output stays scrolled to the start of its lines after each run instead of jumping to the middle.
- On the Mac, Text Replacements with punctuation shortcuts or several lines now appear in the word list.
- MeierScript completion inserts a function as a call with its required parameters, as Xcode does: `getCommands` completes to `getCommands()` and `print` to `print(string)` with the parameter selected, so typing replaces it. Functions declared in the script complete with their parameter names, and keywords such as `let` stay plain words.
- Settings › Editor › Completion › Accept Suggestions with Return makes Return insert the selected suggestion from the list, as in Xcode. It is off by default, so Return still ends the line unless you chose a suggestion with the arrow keys.
- In the Mac version from GitHub, the divider between the run console's Output and Errors panes can be dragged to resize them; a double-click splits them evenly again. The console keeps its height and split.
- In the Mac version from GitHub, the run console's Output and Errors panes stay scrolled to the start of their lines after each run instead of jumping to the middle of long lines.
## v2.2.2 (published November 13, 2026)

Release link: [GitHub Release v2.2.2](https://github.com/h3pdesign/Neon-Vision-Editor/releases/tag/v2.2.2)

- MeierScript files get syntax highlighting and, on the Mac, suggestions for keywords, built-in functions and names.
- In the Mac version from GitHub, a run console runs MeierScript, Python, JavaScript, Ruby, PHP, Lua, R, shell and Swift files.
- On iPhone, a Hide Keyboard button above the keyboard closes it without scrolling the document.
- On iPhone and iPad, tapping a table of contents entry jumps to that heading, even far down a long document.
- Code completion stays quiet inside comments in more languages and keeps suggestions such as #include or $variable.
- On the Mac, text inside multi-line strings and MeierScript comments keeps its string or comment color.
- MeierScript support: `.meierscript` files get syntax highlighting and, on the Mac, suggestions for keywords, built-in functions and names from the document while you type.
- In the Mac version downloaded from GitHub (not the Mac App Store version), a MeierScript console runs the script with the `meierscript` command-line tool from an installed SidUI Editor or SidUI Viewer and shows output and errors in separate panes. Run is ⌘R, Check Syntax is ⇧⌘R, and Auto-Check and opt-in Auto-Run react to each edit.
- Help › MeierScript Help… and the ? button in the MeierScript console open a MeierScript section in the editor help.
- In the Mac version downloaded from GitHub, the run console also runs Python, JavaScript (Node.js), Ruby, Perl, PHP, Lua, R, Bash, Zsh, Fish, PowerShell and Swift files with an interpreter installed on the Mac, such as from Homebrew or the Xcode Command Line Tools. ⌘R runs the script as it is in the editor and opens the console; ⇧⌘R and Auto-Check check the syntax where the language offers a check, and a click on the error jumps to its line. Python uses the interpreter set in Settings or a `.venv` next to the file. The console stays hidden for these languages until you run a script, and Help › Run Scripts Help… explains it.
## v2.2.0 (published November 9, 2026)

Release link: [GitHub Release v2.2.0](https://github.com/h3pdesign/Neon-Vision-Editor/releases/tag/v2.2.0)

- On iPhone Duo, a preview next to the editor starts at the fold, so the document and preview each get one half.
- The iPhone app updates Apple Watch only when your status changes, and network files aren't checked in the background.
- API Route is available as an optional AI provider.
- On the Mac, a Text Replacement shortcut such as “omw” lists its phrase first, and Tab or Return replaces it.
- With Reopen Last Session, Mac tabs come back in the order you left them.
- The Neon Pulse inbox complication on Apple Watch updates as soon as you capture a note.
- On iPhone Duo, a Markdown, JSON, YAML, web, image or PDF preview next to the editor starts at the fold. Without a reported fold, the split stays as before.
- API Route uses claude-haiku-4-5 by default, keeps its API key in the Keychain, and lets you set your own model id (#957).
- On the Mac, typing a Text Replacement shortcut such as "omw" lists its phrase first in the word list. Tab, Right Arrow or Return replaces the shortcut with the phrase (#959).
- With "Reopen Last Session", Mac tabs reopen in the order you left them instead of reversed (#940).
## v2.1.7 (published November 7, 2026)

Release link: [GitHub Release v2.1.7](https://github.com/h3pdesign/Neon-Vision-Editor/releases/tag/v2.1.7)

- On the Mac, words from the macOS dictionary and your Text Replacements appear in a list below the caret as you type.
- Markdown previews and PDF exports show TeX formulas offline, using a bundled copy of KaTeX.
- Typing in large documents on iPhone and iPad is faster, with far less delay per keystroke in files over 1 MB.
- Quitting the Mac app with several tabs open no longer crashes.
- Right Arrow accepts inline suggestions as the setting describes, and Tab also works with Caps Lock on.
- Cheaper Inference is available as an optional AI provider.
- In the word list, Up and Down Arrow pick a word, Tab or Right Arrow accepts it, and Escape closes the list.
- Clicking a word in the list inserts it, and Return accepts a word you picked with the arrow keys.
- Cheaper Inference uses gpt-5.4-mini by default, keeps its API token in the Keychain, and lets you set your own model id.
- Markdown previews and PDF exports render inline and display TeX formulas offline with bundled KaTeX. Formula underscores are preserved, and document JavaScript remains disabled (#942).
## v2.1.6 (published November 1, 2026)

Release link: [GitHub Release v2.1.6](https://github.com/h3pdesign/Neon-Vision-Editor/releases/tag/v2.1.6)

- On smaller Mac screens, every Settings page fits above the Dock again, and taller pages scroll.
- Typing and moving the caret on iPhone and iPad copies the document once per change instead of up to four times.
- On iPhone Duo's unfolded display, the editor toolbar no longer covers the clock and status icons.
- Completion options have their own section in Mac Settings under Editor.
- Notes in Mac Settings wrap onto more lines instead of being cut off.
- Where iPhone Duo doesn't report the status bar's position, the editor toolbar moves to the bottom of the screen.
- On iPhone Duo's unfolded display, the editor toolbar no longer covers the vertical status bar. Where the system doesn't report the status bar's position on that edge, the toolbar returns to the bottom of the screen (#891).
- Typing and moving the caret on iPhone and iPad copies the document once per change instead of up to four times, which keeps large files more responsive.
- On smaller Mac screens, Settings no longer extends behind the Dock. A Settings page taller than the screen now scrolls, and Editor › Completion has its own section so Editor › Behavior fits again (#898).
- No migration required. Existing documents, sessions, and preferences are preserved.
## v2.1.5 (published October 26, 2026)

Release link: [GitHub Release v2.1.5](https://github.com/h3pdesign/Neon-Vision-Editor/releases/tag/v2.1.5)

- Finish words on the Mac from the macOS dictionary and your Text Replacements by pressing Tab.
- Quick Open, Go to Symbol, and the outline no longer rescan your project or document on every keystroke.
- Compare two folders on iPhone and iPad, and open a changed file's diff in the editor.
- The Mac table of contents sidebar reopens the way you left it after quitting.
- Settings on iPhone and iPad has a Close button, including on iPhone Duo's outer display.
- On iPhone, the editor status stays above the keyboard shortcut bar again.
- Settings on iPhone and iPad has a Close button in its top-right corner. On iPhone Duo's outer display the sheet could not be closed (#867).
- With Translucent Window turned on, the iPhone and iPad tab bar no longer turns into one solid grey bar; only the active tab is highlighted (#868).
- On iPhone, the editor status (line, column) sits above the keyboard shortcut bar again instead of covering it while the software keyboard is open.
- Quick Open stays responsive in large projects: deduplicating indexed files and ranking by recency no longer slow down with every file in the index.
## v2.1.3 (published October 24, 2026)

Release link: [GitHub Release v2.1.3](https://github.com/h3pdesign/Neon-Vision-Editor/releases/tag/v2.1.3)

- Select long, unwrapped lines on the Mac by dragging: the editor now scrolls sideways to follow the selection.
- The Mac Markdown formatting bar is back in the editor's top-right corner with all its buttons.
- Scroll the editor from the Mac minimap with the mouse wheel or trackpad.
- Scrolling with the mouse wheel or trackpad while the pointer is over the Mac minimap scrolls the editor.
- Dragging a selection past the left or right edge of a long unwrapped line on the Mac scrolls the editor sideways, so the text being selected stays visible (#854).
- The Mac Markdown formatting bar sits in the editor's top-right corner again, shows all its buttons when there is room, and no longer covers the first lines of text.
- No migration required. Existing documents, sessions, and preferences are preserved.
- Development version 2.1.3 (build 1129).
## v2.1.2 (published October 24, 2026)

Release link: [GitHub Release v2.1.2](https://github.com/h3pdesign/Neon-Vision-Editor/releases/tag/v2.1.2)

- Edit two open Mac documents side by side again, now that every document opens in its own native tab.
- Compare any two open Mac tabs in the diff view again.
- Move a native Mac tab into its own window from the Window menu.
- Side by Side is back on the Mac: choose Toggle Side by Side Editor (⌥⌘\) in the View menu or the Side by Side toolbar button, then pick which open tab to show next to the current one. Both panes are editable, and the Side by Side button is now part of the standard toolbar.
- Adds Move Tab to New Window to the Window menu.
- Side by Side and Compare Open Tabs find the other documents open in the same Mac window's tabs instead of reporting that no other tab is open.
- Save and Save As apply to the Side by Side pane you are editing, and a file conflict or save error on that document brings its tab forward so you can resolve it.
- The second Side by Side pane shows its own minimap, line navigation and cursor position.
- Undo keeps your own edits after saving a new document, and starts fresh when the document changes elsewhere.
- No migration required. Existing documents, sessions, and preferences are preserved.
## v2.1.1 (published October 23, 2026)

Release link: [GitHub Release v2.1.1](https://github.com/h3pdesign/Neon-Vision-Editor/releases/tag/v2.1.1)

- Type or paste into a new Mac tab right away, without clicking into the editor first.
- Mac tabs you return to always show their content, even after the window's first tab was closed.
- Closed Mac tabs stop their background work and no longer reopen on the next launch.
- New native Mac tabs and newly opened documents put the cursor in the editor immediately.
- New native Mac tabs accept typing and paste immediately, without clicking into the editor first.
- Returning to a native Mac tab always shows its content, including after the first tab of a window has been closed.
- Closing a native Mac tab stops its background work and shared-import watcher, and a closed tab no longer reopens after its window's first tab was closed.
- "Open files on current desktop" finds a file that is already open in a background tab instead of opening it twice.
- No migration required. Existing documents, sessions, and preferences are preserved.
- Avoids rewriting unchanged toolbar labels on every document update.
## v2.1.0 (published October 22, 2026)

Release link: [GitHub Release v2.1.0](https://github.com/h3pdesign/Neon-Vision-Editor/releases/tag/v2.1.0)

- Use native Mac document tabs with filenames, active-tab highlighting, and double-click closing.
- Keep the iPhone Duo editor toolbar clear of your document when the phone is closed, open, or partially folded.
- Preserve unsaved edits during external-file refreshes and exact JSON values when formatting.
- Double-click a native Mac document tab to close it, with the existing unsaved-change confirmation.
- Makes native document tabs standard for macOS, replacing the previous in-editor tab strip. Native tabs show filenames, highlight the active document, and share the project sidebar without sharing document contents or preview state.
- On iPhone Duo, moves the editor toolbar into a vertical column on the right edge, below the status bar, when the phone is closed, open, or partially folded, so it no longer covers the bottom of your document (#498).
- Rechecks document revisions before applying external file refreshes, so edits made while a refresh is pending are not replaced by stale content.
- Preserves JSON object member order, repeated keys, exact number tokens, and escaped strings when formatting or combining lines (#802).
- The previous Mac in-editor tab strip is replaced by native document tabs. iPhone, iPad, and visionOS retain their existing platform-specific tab experiences.
- No document conversion is required. Existing saved sessions use the native document-tab layout on macOS.
## v2.0.0 (published October 15, 2026)

Release link: [GitHub Release v2.0.0](https://github.com/h3pdesign/Neon-Vision-Editor/releases/tag/v2.0.0)

- Switch between open Mac documents with less waiting, including large Markdown and source files.
- Place the cursor more reliably on iPhone and iPad, and return to saved positions after large documents load.
- Browse overflowing Mac tabs with visible left and right controls.
- Keeps compatible Markdown previews up to date without reloading unchanged content or losing your scroll position.
- Stops obsolete folder scans when you cancel project indexing.
- Adapts the phone toolbar when the available layout changes between compact and regular width.
- Detects external file rewrites even when file size and modification time are unchanged, preventing stale text indexes during background tab activation.
- Keeps precise iPhone/iPad cursor placement from being overwritten by delayed saved-position updates (#770).
- Restores saved cursor positions after deferred large-file loading completes, without saving temporary placeholder positions (#770).
- Preserves manual scrolling through overflowing Mac tabs and adds accessible left/right navigation controls (#766).
## v1.9.3 (published October 13, 2026)

Release link: [GitHub Release v1.9.3](https://github.com/h3pdesign/Neon-Vision-Editor/releases/tag/v1.9.3)

- Choose plain-text editing instead of CSV/TSV tables on macOS.
- Keep long font names from overlapping controls or widening Settings on Mac, iPhone, and iPad.
- Find Markdown preview and AI provider options in dedicated macOS Settings sections.
- Adds Settings → Editor → Basics → Show CSV/TSV Table View on macOS. Turn it off to edit CSV/TSV as text and stop automatic table detection in new notes without changing file contents (#738).
- Moves project Markdown preview options to Settings → Editor → Markdown Preview on macOS.
- Separates macOS AI settings into provider/model and custom-provider sections, preserving existing credentials and saved values.
- Prevents ordinary multiline notes containing commas from opening as CSV tables (#738).
- Keeps long selected font names inside their dropdown on macOS, iPhone, and iPad without overlapping nearby controls or widening the page. The complete name remains available in the font menu.
- Restores the released native macOS Settings sizing and background behavior, keeping controls accessible above the Dock (#714).
- No migration required. CSV/TSV table views remain enabled by default; existing font choices and AI provider settings are preserved.
## v1.9.2 (published October 6, 2026)

Release link: [GitHub Release v1.9.2](https://github.com/h3pdesign/Neon-Vision-Editor/releases/tag/v1.9.2)

- Delete the previous word with Option-Delete on macOS, including Unicode text.
- Keep mobile editor actions and AI settings accessible from the first layout.
- Optionally rank external AI chat context with explicit TypeSafe consent and conservative fallback.
- Adds configurable Join Lines (Command-J) and Format JSON (Command-Option-J) shortcuts on supported hardware keyboards (#713).
- Allows custom macOS toolbar actions to be reordered in the chooser, including optional preset and AI-provider controls (#715).
- Adds experimental, opt-in Jev ranking of optional context for external AI chat, with TypeSafe disclosure, Keychain storage, conservative fallback, and per-request usage information. Apple Intelligence, Agent Mode, selections, and follow-up context remain outside classification.
- Handles macOS Option-Delete through the existing document edit path, recognizes Unicode letters and combining marks, and leaves read-only preview selections unchanged (#696).
- Restore access to AI provider and Jev settings on iPhone and iPad, and improve Jev disclosure text and Done button contrast.
- Sizes the mobile bottom toolbar from its actual container on first layout, keeping editor actions and Settings visible when the observed editor width has not been populated.
- No migration required. Jev ranking remains disabled unless explicitly enabled and configured.
## v1.9.1 (published October 1, 2026)

Release link: [GitHub Release v1.9.1](https://github.com/h3pdesign/Neon-Vision-Editor/releases/tag/v1.9.1)

- Open and save Japanese Shift-JIS files using Apple's native text encodings.
- Keep the iPad status bar and toolbar separated, with less unused toolbar space.
- Jump to the beginning or end of long macOS documents with Command-Up/Down.
- Exposes Apple’s available text encodings in the existing encoding picker, including Shift-JIS, with persisted encoding choices and non-lossy saving (#674).
- Allows the always-available Settings action to be reordered in custom mobile toolbars (#676).
- Reveals the destination of macOS Command-Up/Down document navigation even when it lies outside the loaded editor viewport, including Shift-selection (#660).
- Loads the destination inside oversized single-line files using a bounded offset-aware window, preserving edit offsets, column reporting and repeated boundary navigation.
- Arranges the mobile status pill and bottom toolbar in one measured stack instead of independent fixed offsets, avoiding touching bars and double keyboard-accessory spacing (#672, #673).
- Fits the iPad bottom toolbar to its visible controls while retaining its window-width limit and horizontal scrolling (#675).
- Detects Shift-JIS KiriKiri text without the CP1251 punctuation corruption, preserving Cyrillic and Western fixtures (#674).
## v1.9.0 (published September 30, 2026)

Release link: [GitHub Release v1.9.0](https://github.com/h3pdesign/Neon-Vision-Editor/releases/tag/v1.9.0)

- Use the app in seven languages, including Danish, French, Spanish, and Japanese.
- Close What’s New directly and see the current release highlights.
- Transfer a text-document copy to a nearby device through an explicit pairing and consent flow.
- Adds Danish, French, Spanish, and Japanese app localization alongside English, German, and Simplified Chinese, including Settings, editor actions, accessibility text, and companion surfaces.
- Adds opt-in nearby text-document transfer with an ephemeral pairing code, encrypted transport, receiver consent, a 4 MB payload limit, and independently staged received copies.
- Adds a visible Close control to What’s New, preserves Escape dismissal, and refreshes its latest release card during release preparation ([#659](https://github.com/h3pdesign/Neon-Vision-Editor/issues/659)).
- Expands localization coverage for dynamic search, toolbar, Git status, and share-import messages.
- Processes macOS terminal output as a bounded primary screen, preserving fragmented UTF-8, progress-line rewrites, cursor movement, erase commands, and text styles while publishing coalesced changed-text patches.
- No document migration is required. Nearby transfers create independent copies rather than synchronizing documents. Physical-device transfer acceptance remains tracked in #164; terminal, UI-test, and profiling acceptance remains tracked in #318.
- Keeps the Help-sheet release cards aligned with the changelog during release preparation.
## v1.8.6 (published September 27, 2026)

Release link: [GitHub Release v1.8.6](https://github.com/h3pdesign/Neon-Vision-Editor/releases/tag/v1.8.6)

- Edit unusually long generated lines on iPhone and iPad without changing the saved text.
- Work with Markdown source and rendered preview side by side again.
- Rearrange macOS document tabs without opening the dragged document first.
- Restores side-by-side Markdown editing and preview as the default; full-window reading remains a Settings option.
- Keeps pathological single-line files editable on iPhone and iPad with display-only segmented wrapping, including when No Wrap is selected. The saved text and copied selections retain their original bytes; ordinary formatted documents retain their chosen layout ([#595](https://github.com/h3pdesign/Neon-Vision-Editor/issues/595)).
- Keeps the Markdown formatting toolbar with the editor instead of overlaying full-window reading.
- Defers macOS document-tab activation until a click completes, allowing a drag to start without switching editors; accepts reorder drops across tab gaps and strip edges ([#632](https://github.com/h3pdesign/Neon-Vision-Editor/issues/632)). Native macOS window tabs remain a separate, future change ([#621](https://github.com/h3pdesign/Neon-Vision-Editor/issues/621)).
- No document migration is required. Full-window Markdown reading remains available in Settings.
- Advances the development build to 1061; release preparation allocates the final build from the live Xcode Cloud counter.
## v1.8.5 (published September 26, 2026)

Release link: [GitHub Release v1.8.5](https://github.com/h3pdesign/Neon-Vision-Editor/releases/tag/v1.8.5)

- Choose whether Markdown opens for editing or full-window reading, and switch modes from the toolbar or keyboard.
- Arrange preferred iPhone and iPad toolbar actions and use configured app shortcuts while the editor has hardware-keyboard focus.
- Navigate line and document boundaries with standard Command-arrow keys on macOS.
- Adds a default Markdown opening mode for editing or full-window reading, with toolbar or Command-Shift-P switching ([#617](https://github.com/h3pdesign/Neon-Vision-Editor/issues/617)).
- Makes configured app shortcuts available while the mobile editor has hardware-keyboard focus; restores the documented Save As, Line Wrap, and Language Search keys, reserves editor-owned editing keys, resolves a macOS shortcut collision, and removes duplicate mobile Settings and Help bindings.
- Fixes the custom iPhone and iPad toolbar icon limit so it matches the selected action count, and lets users reorder their chosen icons ([#615](https://github.com/h3pdesign/Neon-Vision-Editor/issues/615)).
- Restores the standard macOS Command-arrow and Command-Shift-arrow navigation for line and document boundaries ([#622](https://github.com/h3pdesign/Neon-Vision-Editor/issues/622)).
- No document migration is required. Large single-line Unicode JSON responsiveness on iPhone and iPad remains tracked in #595; native macOS tab behavior remains tracked in #621.
- Advances the 1.8.5 development build to 1058; release preparation allocates the final build from the live Xcode Cloud counter.
## v1.8.4 (published September 21, 2026)

Release link: [GitHub Release v1.8.4](https://github.com/h3pdesign/Neon-Vision-Editor/releases/tag/v1.8.4)

- Browse JSON in a structured preview and read YAML with syntax colors.
- Choose how macOS opens files across desktops and handles the last tab.
- Keep space below the cursor when placing it on iPhone and iPad.
- Adds opt-in macOS settings to open files on the current desktop and keep an empty window after closing its last tab.
- Adds structured JSON previews and syntax-colored YAML previews for large documents.
- Uses the same window routing for new and already-open files across macOS Spaces (#583, #584).
- Keeps an empty macOS editor available without creating an unwanted untitled tab; Close Window remains available with Command-Shift-W (#586).
- Reveals space below the cursor after placing it on iPhone and iPad, as well as while typing.
- Preserves YAML string colors across preview pages and restores keyword formatting in previews.
- No document migration is required. Very large single-line Unicode JSON can still stall mobile editing; this remains tracked in #595.
## v1.8.3 (published September 19, 2026)

Release link: [GitHub Release v1.8.3](https://github.com/h3pdesign/Neon-Vision-Editor/releases/tag/v1.8.3)

- Edit complete text documents below 100 MB without entering the excessive-file preview mode.
- Read long lines on iPhone and iPad without losing text when line wrap is disabled.
- Apply themes and formatting consistently, with less repeated work when using Settings.
- Refines mobile toolbars with system-adaptive glass, complete action slots, and an optional larger-symbol setting.
- Fixes clipped unwrapped text on iPhone and iPad by keeping the drawing canvas and horizontal scrolling geometry aligned, including cursor reveal, keyboard transitions, and large-document installs.
- Restores native macOS Settings pane sizing and titlebar material, removes repeated window repositioning, and keeps Settings navigation separate from editor-wide preference refreshes.
- Makes the custom mobile toolbar action-count setting include persistent controls and keeps Settings and Help available.
- Coalesces startup session observations and caches ordinary in-memory document text to avoid repeated materialization during view updates.
- Keeps macOS Settings controls responsive by eliminating the duplicate editor recoloring and layout pass that followed every theme, formatting, or palette change.
- Refreshes the visible macOS editor immediately when themes change, preserves the loaded viewport during recoloring, applies bold keywords and Markdown headings plus italic comments and underlined links in the virtual renderer, and restores framework-type and function-call highlighting across supported programming languages without splitting existing comments, strings, attributes, or declarations or expanding work beyond the existing visible range.
## v1.8.2 (published September 18, 2026)

Release link: [GitHub Release v1.8.2](https://github.com/h3pdesign/Neon-Vision-Editor/releases/tag/v1.8.2)

- View large Markdown documents as rendered Markdown instead of a truncated source preview.
- Open files from Finder even when no editor window is currently open.
- Keep long-document scrolling focused on visible editor rows.
- Renders complete Markdown previews for documents up to 8 MB, including file-backed editor documents.
- Opens an editor window when files or project folders are sent from Finder while no editor window is open.
- Keeps the editor's scroll redraw focused on visible rows and avoids an unnecessary localization override during system-language startup.
- Removes the 180 KB Markdown preview cutoff that showed a truncated raw-text fallback for ordinary large documents.
- Requires hosted release runtime checks and reports unsuccessful post-release documentation merges as failures.
## v1.8.1 (published September 16, 2026)

Release link: [GitHub Release v1.8.1](https://github.com/h3pdesign/Neon-Vision-Editor/releases/tag/v1.8.1)

- Gives iPhone and iPad a compact bottom editor toolbar with easier access to tools while keeping more code visible.
- Makes editor controls, status, and keyboard shortcuts easier to read in light and dark appearances.
- Brings preview and terminal surfaces into line with the selected editor theme.
- Adds a horizontally scrollable iPhone toolbar and an adaptive-width iPad toolbar; compact controls appear while scrolling.
- Keeps the mobile editor keyboard toolbar visible by default and adds a setting to control it.
- Uses system Liquid Glass for supported controls and respects system glass and accessibility appearance settings.
- Adds Markdown theme selection to the iPad preview menu.
- Keeps the mobile keyboard toolbar clear of the editor and on-screen keyboard, with a frosted surface in light and dark mode.
- Centers and collapses the mobile editor status above the bottom toolbar, then hides it while scrolling.
- Aligns preview headers and uses the editor theme for project cards and terminal surfaces.

## v1.8.0 (published September 14, 2026)

Release link: [GitHub Release v1.8.0](https://github.com/h3pdesign/Neon-Vision-Editor/releases/tag/v1.8.0)

- Opens files from Finder by dropping them anywhere in the macOS workspace, with each file placed in its own editor tab.
- Keeps large terminal output, Git diffs, project indexing, and long-document tab switching responsive under sustained workloads.
- Uses Swift 6.4 and OS 27 Foundation improvements while preserving the existing deployment targets.
- Adapts editor panes, project tools, settings, previews, and native tabs to the space available on compact, regular, split, and foldable iPhone layouts.
- Adds native macOS file drag and drop with modern DropSession handling and a compatible path for older supported macOS releases.
- Adds a compact five-step macOS window-surface slider that moves from dense native frosted glass to a lighter frosted surface while preserving background blur.
- Streams terminal output incrementally into a native text view and precomputes stable Git diff rows.
- Reduces repeated URL normalization during project scans and uses the measured faster byte-iteration path for large files.
- Uses measured size classes, flexible pane widths, scaled tab typography, and safe-area-aware margins instead of assuming a specific iPhone or iPad shape.
- Keeps a newly selected long document's complete content visible instead of applying a stale scroll position from the previous tab.
## v1.7.6 (published September 12, 2026)

Release link: [GitHub Release v1.7.6](https://github.com/h3pdesign/Neon-Vision-Editor/releases/tag/v1.7.6)

- Keeps macOS editor text intact while scrolling long or wrapped documents.
- Restores reliable line rendering when scrolling with the Markdown preview and sidebars open.
- Preserves the virtual editor's bounded layout and redraw behavior while repairing ordinary scroll updates.
- Repaints only the visible Core Text canvas region during ordinary scrolling, preserving the fast virtualized layout path.
- Prevents stale AppKit backing pixels from covering or clipping editor lines during macOS scrolling.
- Removes official Homebrew Cask branch and pull-request generation from release automation. Releases continue updating `h3pdesign/homebrew-tap`, while the official cask relies on Homebrew's upstream livecheck process.
## v1.7.5 (published September 11, 2026)

Release link: [GitHub Release v1.7.5](https://github.com/h3pdesign/Neon-Vision-Editor/releases/tag/v1.7.5)

- Restores reliable drag-to-reorder behavior for native macOS document tabs.
- Makes large-document scrolling smoother by keeping ordinary scroll events on AppKit's composited path.
- Keeps the editor and minimap synchronized without repeating imperceptible viewport updates.
- Reuses prepared Core Text rows across fine-grained scrolling while retaining an ahead-of-viewport render window.
- Prevents native tab items from being treated as draggable window background instead of receiving their own reorder gesture.
- Stops ordinary macOS editor scrolling from invalidating the complete canvas and rebuilding visual rows for subpoint movement.
- Coalesces editor viewport publications and avoids duplicate SwiftUI minimap state updates.
## v1.7.4 (published September 11, 2026)

Release link: [GitHub Release v1.7.4](https://github.com/h3pdesign/Neon-Vision-Editor/releases/tag/v1.7.4)

- Keeps Markdown and PDF project browsing responsive while large preview collections are prepared.
- Reduces avoidable SwiftUI panel invalidations as indexed project files finish loading.
- Preserves progressive preview feedback while publishing UI changes in bounded batches.
- Updates project-preview cards and progress in bounded batches instead of invalidating the complete panel for every indexed file.
- Prevents per-file loading-status publications from triggering redundant SwiftUI project-preview refreshes.
## v1.7.3 (published September 11, 2026)

Release link: [GitHub Release v1.7.3](https://github.com/h3pdesign/Neon-Vision-Editor/releases/tag/v1.7.3)

- Completes macOS 27 release readiness while keeping existing deployment targets and runtime availability checks for older systems.
- Makes macOS theme changes, settings updates, and document-tab activation more responsive by avoiding redundant preference and window-composition work.
- Restores a coherent system-glass appearance across visionOS themes and reading surfaces.
- Enables the macOS 27 Agent Mode sources in Xcode 27 App Store and notarized builds while preserving runtime availability checks and older-OS compatibility.
- Validates the application with the macOS, iOS/iPadOS, and visionOS 27 SDKs accepted by App Store Connect.
- Prevents a theme selection from publishing ten process-wide preference changes and removes unrelated full-window composition work from theme updates.
- Avoids unnecessary editor highlighting and window-chrome refreshes during macOS settings changes and tab activation.
- Keeps visionOS System Glass light in light mode and prevents mixed light and dark surfaces in Paper and other appearance themes.
- Moves hosted platform, release-validation, and notarized-release jobs to GitHub's `xcode-27` runner and verifies the macOS, iOS/iPadOS, and visionOS 27 SDK paths before compiling them in CI; production archives continue to reject beta Xcode builds.
- Centralizes Xcode and SDK validation across CI and release workflows and correctly rejects both `Xcode-beta.app` and underscored beta installation names from production archives.
## v1.7.2 (published September 9, 2026)

Release link: [GitHub Release v1.7.2](https://github.com/h3pdesign/Neon-Vision-Editor/releases/tag/v1.7.2)

- Keeps editor chrome responsive and visually consistent across macOS, iOS, and iPadOS.
- Reduces the visible delay before syntax highlighting appears when switching documents.
- Keeps the AI assistant, Markdown controls, and Find & Replace surfaces readable in opaque and translucent themes.
- Refines mobile tab transitions, tab spacing, toolbar placement, and theme-aware translucent surfaces.
- Aligns the AI assistant panel, Markdown controls, and Find & Replace surfaces with the active sidebar and editor themes.
- Prevents mobile tabs and toolbar controls from clipping at the edges during selection and scrolling.
- Prevents interrupted macOS window drags from extending editor text selection.
- Starts macOS syntax highlighting as soon as the selected tab viewport is available.
## v1.7.1 (published September 9, 2026)

Release link: [GitHub Release v1.7.1](https://github.com/h3pdesign/Neon-Vision-Editor/releases/tag/v1.7.1)

- Keeps native document tabs, sidebars, editor surfaces, and Settings visually consistent across macOS, iOS, and iPadOS window modes.
- Applies appearance and layout changes immediately when switching Light, Dark, or System mode.
- Makes tab switching and Settings navigation feel immediate while preserving the native platform controls.
- Replaces the remaining legacy tab-bar paths with native platform tab implementations.
- Preserves complete tab borders, spacing, and translucent surfaces across hover, selection, and appearance changes.
- Aligns tab, TOC sidebar, project sidebar, line-number, and editor backgrounds in opaque and translucent modes.
- Prevents tab borders from clipping, flashing, or disappearing during hover and theme transitions.
- Keeps Settings content sized to the selected tab and opens the Settings window in a stable editor-relative position.
- Restores drag-to-move behavior across the macOS top bar without applying window-drag handling to the editor surface.
- Keeps cursor-based text selection available on iPhone, iPad, and visionOS.
## v1.7.0 (published September 8, 2026)

Release link: [GitHub Release v1.7.0](https://github.com/h3pdesign/Neon-Vision-Editor/releases/tag/v1.7.0)

- Keeps native document tabs, sidebars, editor surfaces, and Settings visually consistent across macOS, iOS, and iPadOS window modes.
- Applies appearance and layout changes immediately when switching Light, Dark, or System mode.
- Makes tab switching and Settings navigation feel immediate while preserving the native platform controls.
- Replaces the remaining legacy tab-bar paths with native platform tab implementations.
- Preserves complete tab borders, spacing, and translucent surfaces across hover, selection, and appearance changes.
- Aligns tab, TOC sidebar, project sidebar, line-number, and editor backgrounds in opaque and translucent modes.
- Prevents tab borders from clipping, flashing, or disappearing during hover and theme transitions.
- Keeps Settings content sized to the selected tab and opens the Settings window in a stable editor-relative position.
## v1.6.4 (published September 8, 2026)

Release link: [GitHub Release v1.6.4](https://github.com/h3pdesign/Neon-Vision-Editor/releases/tag/v1.6.4)

- Keeps macOS typing visually stable while preserving the native editor viewport.
- Makes empty native titlebar space usable for window movement without sacrificing toolbar actions.
- Keeps the editor’s native tab and viewport lifecycle intact while these macOS chrome fixes are applied.
- Type continuously on macOS without editor flicker.
- Move the window from unused titlebar and toolbar space while keeping toolbar controls usable.
- Switch between open documents while the editor preserves the current frame and loads previews in the background.
- Keep long, unwrapped iPhone lines visible and stable while typing and scrolling.
- Improve hardware-keyboard word and logical-line selection on iPhone and iPad.
- Match current-line highlighting to the selected editor theme.
- Stops per-character document length and dirty-state changes from rebuilding the macOS editor configuration.
## v1.6.3 (published September 7, 2026)

Release link: [GitHub Release v1.6.3](https://github.com/h3pdesign/Neon-Vision-Editor/releases/tag/v1.6.3)

- Switch between open documents with less visible delay, including when changing between Markdown and source files.
- Keep local development builds usable without requiring a Developer ID certificate for Quick Look.
- Preserve a responsive first frame while deferred rendering catches up in the background.
- The selected editor publishes its first frame before deferred layout and preview work begins.
- Makes macOS tab switching responsive by publishing the selected editor before deferred Core Text layout and Markdown preview work runs.
- Avoids synchronous large-file inspection and preview parsing while selecting a tab, including when switching between Markdown and source files.
- Fixes Markdown PDF export clipping, removes interactive code controls from exports, preserves A4 page dimensions, and uses content and code-line boundaries for pagination without blank trailing pages.
- Find in Files now applies root and nested .gitignore rules and the sidebar's Ignored Folders settings consistently, pruning excluded directories while retaining text files with unknown extensions.
- Corrects mobile line-number updates while typing and scrolling, and removes the fixed width ceiling that clipped long unwrapped lines.
- Adds three lines of bottom editing space and keeps context below the active caret on iOS/iPadOS and visionOS.

## v1.6.2 (published September 5, 2026)

Release link: [GitHub Release v1.6.2](https://github.com/h3pdesign/Neon-Vision-Editor/releases/tag/v1.6.2)

- Detects external edits on network volumes even when filesystem change notifications are missed.
- Lets you disable the automatic Welcome Tour and opens Finder documents without interrupting them with a tour.
- Keeps purchase feedback stable while Settings updates and product information refreshes.
- Improves external-document save safety and opens text files with unknown extensions or no extension.
- Adds a background metadata polling fallback for open network-volume files, reusing the existing external-change conflict handling.
- Adds an automatic Welcome Tour preference; Finder file launches suppress the tour, including after app updates.
- Presents purchase alerts using local SwiftUI presentation state and preserves the latest queued purchase message.
- Retains a complete local recovery copy of external-document save payloads on iOS/iPadOS and visionOS.
- Avoids duplicate network-file checks and skips tabs that are still loading or already reviewing an external change.
- Rechecks launch intent before presenting a delayed Welcome Tour.

## v1.6.1 (published September 4, 2026)

Release link: [GitHub Release v1.6.1](https://github.com/h3pdesign/Neon-Vision-Editor/releases/tag/v1.6.1)

- Brings official Emmet 2 abbreviation expansion to markup and stylesheet editing across the native editors.
- Restores the established macOS editor commands and interactions after the move to bounded virtual rendering.
- Improves large-document responsiveness while correcting HTML/CSS colors and App Store support-purchase handling.
- Expands complex HTML, JSX, CSS, SCSS, Less, Sass, and related Emmet abbreviations with configured indentation.
- Restores Tab-to-accept inline completion, Vim navigation, Markdown shortcuts, drag and drop, rich-text paste, code snapshots, and whitespace inspection in the macOS virtual editor.
- Caches generation-safe bounded viewports and enforces median latency budgets for typing, scrolling, selection, and viewport reloads.
- Colors HTML tags, attributes, strings, embedded CSS properties, and numbers as separate syntax tokens instead of treating complete attribute or style values as one string.
- Reads offscreen selections and edits through bounded UTF-16 document ranges instead of materializing an entire file-backed document.
- Preserves tab selection, preview, structured-data, AI completion, toolbar, and persistence behavior when switching to the virtual editor.
- Uses the correct StoreKit purchase action on visionOS and recovers product loading cleanly during App Review-style sessions.
## v1.6.0 (published September 3, 2026)

Release link: [GitHub Release v1.6.0](https://github.com/h3pdesign/Neon-Vision-Editor/releases/tag/v1.6.0)

- Opens and edits large Markdown and source files with less blocking work and bounded viewport rendering.
- Keeps scrolling, rapid typing, Unicode edits, and saving reliable in large documents.
- Adds native macOS HEX color previews and a color picker directly in the source editor.
- Prepares large-file indexes in the background and limits rendering to visible rows and bounded document windows.
- Shows color swatches for supported HEX literals and preserves their format when editing colors.
- Coalesces recent-file and performance-history persistence so repeated editor actions do not queue obsolete preference writes.
- Prevents blank scrolling after editor-width changes and preserves forward content in bounded viewports.
- Refreshes edit coordinates before consecutive keystrokes, preserving typed text and accurate caret positions.
- Keeps independent document views valid until the underlying content changes.
- Uses exact document positions for navigation across uneven line lengths and offscreen accessibility reporting.

## v1.5.6 (published August 29, 2026)

Release link: [GitHub Release v1.5.6](https://github.com/h3pdesign/Neon-Vision-Editor/releases/tag/v1.5.6)

- Makes the iPhone and iPad editor toolbar more compact and language-aware without hiding full menu names or accessibility context.
- Restores predictable Markdown list continuation and native text-selection commands across mobile and macOS editors.
- Keeps collapsed and expanded Markdown formatting controls readable without wasting editor space or covering actions.
- Uses icon-only mobile toolbar presets and language-specific symbols or initials for the current document language.
- Adds a horizontally scrollable mobile Markdown formatting row while keeping the collapsed control in a compact opaque pill over a transparent surrounding area.
- Treats explicit language choices as tab-level overrides so automatic detection does not immediately replace the user's selection.
- Makes Settings and Help toolbar visibility follow their configured switches in standard, all-actions, and custom presets.
- Increments ordered Markdown markers such as `1.` to `2.` and `9)` to `10)` when continuing lists, including in the macOS virtual editor.
- Restores the system edit menu for caret-only interactions so Select and Select All remain available while preserving snapshot actions for selected ranges.
- Prevents editor characters from bleeding through the collapsed Markdown formatting pill and keeps the expanded action row reachable by horizontal scrolling.
## v1.5.5 (published August 29, 2026)

Release link: [GitHub Release v1.5.5](https://github.com/h3pdesign/Neon-Vision-Editor/releases/tag/v1.5.5)

- Prevents AppKit and Core Text drawing from leaking text state between macOS virtual-editor rows and producing mirrored or upside-down glyphs.
- Makes Apple Pencil a precision iPad editing input with hover caret preview and direct range selection.
- Keeps Markdown live-preview text at the exact resolved editor font size on every supported platform.
- Makes the release regression suite more reliable while parallel performance, filesystem, and PTY tests compete for resources.
- Draws every virtual-editor line through an isolated Core Text boundary that derives coordinates from the canvas and restores inherited text state.
- Uses Pencil-only hover and drag recognizers for caret preview and range selection, with side tap or squeeze undo that respects system shortcut preferences.
- Strengthens cross-platform preview-size coverage and asynchronous release-test deadlines.
- Stops line-number, wrapped-row, and marked-text drawing from contaminating subsequent Core Text matrix and position state.
- Removes the stale macOS regression expectation for the retired `0.96` Markdown preview scale.
- Prevents false external-refresh and terminal-session failures during heavily parallelized test runs.

## v1.5.4 (published August 27, 2026)

Release link: [GitHub Release v1.5.4](https://github.com/h3pdesign/Neon-Vision-Editor/releases/tag/v1.5.4)

- Restores access to every wrapped source row in the macOS editor after project-sidebar or preview width changes.
- Keeps the final document lines reachable at both narrow and wide editor widths.
- Preserves responsive virtual-editor layout without performing unbounded full-document measurement.
- Measures a bounded, distributed sample of wrapped rows when calculating the virtual canvas scroll extent.
- Uses exact row accounting for fully loaded documents and immediate expansion when wrapping increases.
- Prevents the macOS editor from stopping before the document's final lines when the project sidebar or preview narrows the source pane.
- Recalculates cached row geometry after sidebar width transitions without reintroducing unbounded layout work.
## v1.5.3 (published August 27, 2026)

Release link: [GitHub Release v1.5.3](https://github.com/h3pdesign/Neon-Vision-Editor/releases/tag/v1.5.3)

- Makes large-file editing and scrolling more responsive across macOS, iOS, and iPadOS.
- Reduces unnecessary editor, project, preview, and session-state refreshes during routine interaction.
- Adds a distraction-free focus mode while improving editor selection, project-row clarity, and accessibility context.
- Caches macOS viewport render snapshots and incrementally prepares syntax-highlighted lines outside the draw path.
- Adds revision-aware iOS line metadata, no-wrap width caching, and bounded formatting for large documents.
- Adds focused SwiftUI observation snapshots, preview reload measurements, and CI-exported performance results.
- Adds Focus Mode to hide secondary editor chrome without changing the open document or workspace state.
- Prevents the editor canvas from taking focus merely because it moved into a window.
- Improves editor accessibility with document, line, column, selection, and read-only context.
- Splits the root observer composition so supported public Xcode releases can type-check it reliably.
## v1.5.2 (published August 22, 2026)

Release link: [GitHub Release v1.5.2](https://github.com/h3pdesign/Neon-Vision-Editor/releases/tag/v1.5.2)

- Keeps Markdown preview body text at the same effective base size as the editor while font zoom changes.
- Adds measurable large-document performance coverage before further virtual-renderer changes.
- Improves editor rendering efficiency by caching resolved syntax colors for each configured theme.
- Adds 100,000-line benchmarks for typing, scrolling, selection, and viewport reload latency.
- Adds Time Profiler and Animation Hitches capture support with readable baseline trace bundles.
- Adds visual regression coverage for light and dark translucent and opaque editor surfaces.
- Removes the macOS preview's hidden 0.96 font-size reduction so preview text no longer drifts smaller than the editor.
- Removes an unreachable duplicate Warm Sepia toolbar theme mapping that produced a compiler warning.
## v1.5.1 (published August 21, 2026)

Release link: [GitHub Release v1.5.1](https://github.com/h3pdesign/Neon-Vision-Editor/releases/tag/v1.5.1)

- Makes Markdown preview themes more vivid, differentiated, and reliable in both light and dark mode.
- Improves project-folder opening and stabilizes the Sparkle update dependency.
- Keeps live preview and exported Markdown styling aligned across supported appearances.
- Adds distinct Plasma and Deep Ocean palettes and strengthens High Contrast, Warm Sepia, Nordic Light, Article, Notebook, Terminal Notes, and Developer Slate.
- Adds Ember Glow, Forest Canopy, Ultraviolet, Cobalt, and Mint Paper for a broader set of vivid, differentiated preview styles.
- Adds theme-specific heading accents, semantic color tokens, richer Markdown component styling, and live-preview/export CSS parity.
- Keeps legacy theme identifiers compatible while preventing visible theme palette collisions.
- Separates Neon Editorial and Nordic Light from default palette fallbacks in the affected appearance modes.
- Adds regression coverage for theme uniqueness, vivid component styling, image captions, and export parity.
- Pins Sparkle to a reproducible `2.9.5` package version to avoid missing package-product resolution.
## v1.5.0 (published August 20, 2026)

Release link: [GitHub Release v1.5.0](https://github.com/h3pdesign/Neon-Vision-Editor/releases/tag/v1.5.0)

- Makes the macOS virtual editor more dependable for selection, keyboard navigation, and tab closing.
- Restores complete editor theme customization, including canvas, text, cursor, selection, and gutter colors.
- Adds a polished code-snapshot workflow with more themes and export sizes for sharing source excerpts.
- Adds ten code-snapshot themes, gradient and transparent backgrounds, configurable window details, typography, padding, corners, and responsive export sizes.
- Adds an opaque editor canvas option for true theme backgrounds while retaining translucent sidebars and window chrome.
- Keeps the Markdown formatting toolbar available as a compact translucent control directly below the macOS tab bar.
- Aligns line numbers to the first visual row of wrapped content at every supported editor font size and line height.
- Makes Up and Down arrow navigation move the caret between visual rows, including wrapped text and viewport transitions.
- Routes Command-W from the editor to the selected tab and preserves the unsaved-changes confirmation instead of closing the window.
- Applies selected theme colors consistently to editor text, canvas, line numbers, caret, selection, marked text, and input-method text.
## v1.4.6 (published August 16, 2026)

Release link: [GitHub Release v1.4.6](https://github.com/h3pdesign/Neon-Vision-Editor/releases/tag/v1.4.6)

- Gives Finder Quick Look previews meaningful syntax colors across more supported languages and file types.
- Keeps compact Finder previews focused on content while retaining navigation controls in the full Quick Look window.
- Makes Markdown preview controls clearer, consistently aligned, and easier to identify.
- Adds dedicated Quick Look highlighting for SQL, TeX, configuration files, strings files, delimited data, logs, notebooks, Dockerfiles, and Makefiles.
- Adds a post-release documentation workflow that waits for publication to settle, repairs release drift, validates the result, and creates a signed update when needed.
- Prevents supported Quick Look languages from falling back to mostly one-color plain text.
- Preserves correct token ranges for Unicode text containing embedded CSS or JavaScript.
- Hides Markdown controls and branding in compact Finder previews without removing them from the expanded Quick Look experience.
- Replaces loosely aligned icon-only Markdown actions with an aligned Preview, Source, and Contents control group.

## v1.4.5 (published August 16, 2026)

Release link: [GitHub Release v1.4.5](https://github.com/h3pdesign/Neon-Vision-Editor/releases/tag/v1.4.5)

- Keeps the macOS virtual editor writable across its full width after changing sidebars or Markdown preview.
- Restores line wrapping immediately when the editor viewport changes.
- Preserves fast tab switching while correcting viewport reflow.
- Makes the active editor viewport width authoritative for virtual-row layout and fragment caching.
- Prevents virtual rows from being cached using the canvas's previous width during preview and sidebar transitions.
- Stops overlay scrollbars from reserving an uneditable strip inside the editor viewport.
- Invalidates cached row fragments when their wrapping width or wrap mode no longer matches the active viewport.
## v1.4.4 (published August 15, 2026)

Release link: [GitHub Release v1.4.4](https://github.com/h3pdesign/Neon-Vision-Editor/releases/tag/v1.4.4)

- Makes the on-screen keyboard accessory reliable for touch editing on iPhone and iPad.
- Adds small editor commands that make sharing locations and cleaning lists faster.
- Preserves line wrapping through preview and sidebar layout transitions.
- Adds configurable Save, Find, Undo, and Redo actions before bracket tokens above the on-screen keyboard.
- Adds Copy Current Editor Reference and Sort & Deduplicate Lines commands.
- Restores the keyboard accessory when the software keyboard is visible, including Simulator sessions where a keyboard controller is also present.
- Prevents macOS virtual-editor width measurements from disabling line wrapping after preview or sidebar transitions.
- Keeps the table-of-contents sidebar layout transition from leaving the editor at a stale width.

## v1.4.3 (published August 15, 2026)

Release link: [GitHub Release v1.4.3](https://github.com/h3pdesign/Neon-Vision-Editor/releases/tag/v1.4.3)

- Keeps macOS editing stable while changing workspace and Brain Dump layouts.
- Makes Markdown preview actions easier to reach without crowding the main toolbar.
- Preserves full-width line wrapping while sidebars and split previews change.
- Moves Markdown preview export and style actions into the split preview header.
- Adds a dedicated Markdown Cards button to the Standard and Writing toolbar presets.
- Prevents preview-divider resizing from feeding geometry changes back into the editor while dragging.
- Restores the virtual editor's usable width after sidebar, preview, and workspace changes.
- Prevents the first editor row from drawing beneath the tab bar.
- Prevents Brain Dump from collapsing open-document text into one-character columns.
## v1.4.2 (published August 15, 2026)

Release link: [GitHub Release v1.4.2](https://github.com/h3pdesign/Neon-Vision-Editor/releases/tag/v1.4.2)

- Makes detached Markdown previews easier to read over the desktop while preserving a transparent glass appearance.
- Keeps macOS editor, sidebar, and preview surfaces visually consistent when translucency is enabled or disabled.
- Aligns build metadata across every app target for reliable Xcode Cloud archives.
- Adds a light frosted-glass layer to detached Markdown previews and Finder Quick Look Markdown previews.
- Uses the selected translucent window mode consistently across editor-related macOS surfaces.
- Uses ultra-thin material for macOS sidebars when window translucency is disabled.
- Prevents the editor canvas from reverting to a white background when translucency is disabled.
- Prevents vertical seams between editor panes in translucent mode and restores reliable line wrapping after tab or preview changes.
- Keeps app, extension, widget, App Clip, and Watch targets on one build number.
## v1.4.1 (published August 14, 2026)

Release link: [GitHub Release v1.4.1](https://github.com/h3pdesign/Neon-Vision-Editor/releases/tag/v1.4.1)

- Keeps the macOS editor responsive while navigating and editing file-backed documents.
- Makes compact iPhone editor controls and document outlines easier to scan.
- Improves project navigation, structured-text workflows, and Quick Look reliability.
- Uses a bounded macOS virtual editor with viewport-aware editing, selection, and scrolling for file-backed documents.
- Adds project-sidebar expansion persistence, lazy directory loading, adjustable text size, and improved overlay scrollers.
- Adds Typst templates and a safe plain-text-to-JSON structuring workflow.
- Keeps every named iPhone and iPad toolbar-preset action directly reachable in the horizontal toolbar.
- Adds pinch-to-zoom sizing for project-sidebar file items.
- Shows concise language labels such as `MD`, `JS`, and `TS` in the iPhone toolbar while preserving full picker and VoiceOver names.
- Adds subtle spacing between compact table-of-contents entries without loosening their indentation or content layout.
## v1.4.0 (published August 12, 2026)

Release link: [GitHub Release v1.4.0](https://github.com/h3pdesign/Neon-Vision-Editor/releases/tag/v1.4.0)

- Keeps large documents editable with a file-backed document model and bounded live editor virtualization.
- Removes full-document compatibility work from the per-edit path for responsive large-file editing.
- Restores reliable content installation when opening ordinary files such as the changelog.
- Adds bounded viewport loading, scrolling, editing, generation checks, and caret/selection preservation for large files.
- Applies UTF-16 editor mutations directly through the active document viewport instead of copying the whole document for each edit.
- Preserves encoding, line-ending, external-change, and atomic-save behavior across file-backed edits.
- Fixes ordinary documents opening with an empty macOS editor while the outline still showed their content.
- Prevents bounded viewport scrolling from double-counting the absolute document position.
- Preserves selections and caret positions when a live viewport is replaced.
## v1.2.5 (published August 7, 2026)

Release link: [GitHub Release v1.2.5](https://github.com/h3pdesign/Neon-Vision-Editor/releases/tag/v1.2.5)

- Keeps generated and minified source files responsive by avoiding unnecessary full-document regex highlighting.
- Preserves fast, viewport-scoped syntax coloring for large JSON, HTML, and CSV documents.
- Makes large-file behavior easier to control with clear generated-file highlighting options.
- Adds Automatic, Full, and Off generated-file syntax highlighting modes.
- Detects common generated-source markers and very long minified lines with a bounded prefix scan.
- Extends the large-file benchmark and performance contract with HTML and minified JavaScript fixtures.
- Updates the app icon for the iOS, iPadOS, and macOS 27 Liquid Glass appearance, including the revised iOS 26 shared presentation. Thanks to [@LegalizeNukes](https://github.com/LegalizeNukes) for the new icon design.
- Stops stale or expensive syntax passes from being scheduled for likely generated JavaScript and similar source files.
- Keeps macOS and iOS syntax-highlight caches stable when generated-file highlighting is intentionally suppressed.

## v0.4.22 (published February 16, 2026)

Release link: [GitHub Release v0.4.22](https://github.com/h3pdesign/Neon-Vision-Editor/releases/tag/v0.4.22)

- Added shared syntax-regex compilation cache across highlight passes on macOS and iOS.
- Improved large-document responsiveness by avoiding full regex reprocessing on caret-only moves.
- Improved iOS line-number gutter performance by caching line-count driven rendering paths.
- Fixed macOS ruler hot-path overhead with cached UTF-16 line-start indexing and logarithmic lookup.

## v0.4.21 (published February 16, 2026)

Release link: [GitHub Release v0.4.21](https://github.com/h3pdesign/Neon-Vision-Editor/releases/tag/v0.4.21)

- Added curated popular themes including Dracula, One Dark Pro, Nord, Tokyo Night, and Gruvbox.
- Improved direct-distribution updater flow with in-app download, verification, and staged install.
- Improved updater safety by constraining install actions to direct-distribution macOS builds.
- Fixed Main Thread Checker violations around `NSTextView` string and selection snapshots.
- Fixed Neon Glow token mapping for intended palette readability.

## v1.0.0 milestone context

- App is available on [App Store](https://apps.apple.com/app/neon-vision-editor/id6758950965) with preview builds via [TestFlight](https://testflight.apple.com/join/YWB2fGAP).
- Core launch scope included macOS, iPadOS, and iOS platform parity with native implementation.

## Related Pages

- [Overview](/apps/neon-vision-editor/overview)
- [Launch Story](/apps/neon-vision-editor/launch-story)
- [Features](/apps/neon-vision-editor/features)
- [Gallery](/apps/neon-vision-editor/gallery)
- [Known Issues](/apps/neon-vision-editor/known-issues)
- [FAQ](/apps/neon-vision-editor/faq)
