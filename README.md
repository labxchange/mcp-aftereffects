![MCP for After Effects](https://raw.githubusercontent.com/kumoproductions/mcp-aftereffects/main/assets/ogp.png)

# mcp-aftereffects

[![CI](https://github.com/labxchange/mcp-aftereffects/actions/workflows/ci.yml/badge.svg)](https://github.com/labxchange/mcp-aftereffects/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](./LICENSE)
[![Node](https://img.shields.io/badge/node-%3E%3D24-informational)](package.json)
[![After Effects](https://img.shields.io/badge/After%20Effects-2024%E2%80%932026-informational)](https://www.adobe.com/products/aftereffects.html)
[![Platform](https://img.shields.io/badge/platform-Windows%20%7C%20macOS-informational)](#requirements)

English | [日本語](./README.ja.md)

## LabXchange fork: install and safe configuration

This is the LabXchange fork of [kumoproductions/mcp-aftereffects](https://github.com/kumoproductions/mcp-aftereffects). Its package is `@labxchange/mcp-aftereffects`. It is distributed only as a tarball on this repository's [GitHub Releases](https://github.com/labxchange/mcp-aftereffects/releases). It is not on npm.

> [!WARNING]
> **Do not install the server by package name.** Do not run `npx @kumoproductions/mcp-aftereffects` or `npx @labxchange/mcp-aftereffects`. The first installs the upstream package without this fork's pins. The second asks npm for a name this fork never publishes, so npm could install a package that someone else registered under it. Always use the release URL below.

### First-time setup, step by step

This guide is for anyone, with no coding knowledge needed. It connects the Claude Desktop app to After Effects. It takes about 10 minutes. You do it once per computer.

You need:

- A Mac or Windows computer with After Effects 2024, 2025 or 2026.
- The Claude Desktop app, signed in. Download it from [claude.ai/download](https://claude.ai/download).
- Permission to install apps on your computer.

#### Step 1: Install Node.js

Node.js is a free program that runs this connector in the background. You do not use it directly.

1. Go to [nodejs.org](https://nodejs.org).
2. Download the installer marked **LTS**. The version must be 24 or higher.
3. Open the installer and accept the default options.

Use the installer from nodejs.org. Claude Desktop may not find a copy of Node.js that was installed in another way, for example with Homebrew.

To check the installation, open **Terminal** (Mac) or **Command Prompt** (Windows). Type this command and press Enter:

```bash
node -v
```

The result must start with `v24` or a higher number. If it says "command not found", restart the computer and try again.

#### Step 2: Turn on scripting in After Effects

The connector controls After Effects through scripts. After Effects blocks scripts from writing files until you allow it.

1. Open After Effects.
2. Open the preferences: **After Effects → Settings → Scripting & Expressions** (Mac), or **Edit → Preferences → Scripting & Expressions** (Windows).
3. Turn on **Allow Scripts to Write Files and Access Network**.
4. Click **OK**.

#### Step 3: Open the Claude Desktop configuration file

1. Open the Claude Desktop app.
2. Open **Settings**. Then click **Developer**.
3. Click **Edit Config**. A folder opens, with the file `claude_desktop_config.json` selected.
4. Open that file in a plain text editor: **TextEdit** (Mac) or **Notepad** (Windows).

The file is in one of these places if you need to find it yourself:

- Mac: `~/Library/Application Support/Claude/claude_desktop_config.json`
- Windows: `%APPDATA%\Claude\claude_desktop_config.json`

#### Step 4: Add the After Effects connector

If the file is empty, or it contains only `{}`, replace everything in it with the text below. Copy all of it, including the first and last curly brackets.

```json
{
  "mcpServers": {
    "aftereffects": {
      "command": "npx",
      "args": [
        "-y",
        "--package=https://github.com/labxchange/mcp-aftereffects/releases/download/v0.3.2-lx.1/labxchange-mcp-aftereffects-0.3.2-lx.1.tgz",
        "mcp-aftereffects"
      ],
      "env": {
        "AE_MCP_ENABLE_EVAL": "0",
        "AE_MCP_ALLOW_CATEGORIES": "batch,comp,effect,egp,expression,font,footage,item,keyframe,layer,marker,mask,project,property,render,shape,text,timeline,transform,viewer"
      }
    }
  }
}
```

If the file already has other text, do not delete it. Ask a developer to add the `"aftereffects"` part inside the existing `"mcpServers"` section. A missing comma or bracket stops all connectors from loading.

Do not change the two lines under `"env"`. They are the safety settings. [What the two settings do](#what-the-two-settings-do) explains them.

If TextEdit changes the quotation marks to curly quotes (“ ”), the file breaks. Turn this off in **TextEdit → Settings → Smart quotes**, or ask a developer to check the file.

Save the file and close it.

#### Step 5: Restart Claude Desktop

Quit Claude Desktop completely. Closing the window is not enough.

- Mac: press **Cmd + Q** while Claude is in front.
- Windows: right-click the Claude icon in the taskbar tray (near the clock) and click **Quit**.

Then open Claude Desktop again. The first start can take a minute, because it downloads the connector.

To check the connection, start a new chat and open the tools menu in the message box. **aftereffects** must be in the list and turned on.

#### Step 6: Try it on a copy of a project

Use a copy of a project for your first tries, not your only copy of real work.

1. In Finder or File Explorer, duplicate an `.aep` file.
2. Open the copy in After Effects.
3. In Claude Desktop, start a new chat and type:

```text
Using the After Effects tools, list the compositions in my open project.
```

Claude asks permission before it uses a tool for the first time. Click **Allow**.

On a Mac, a window may ask whether Claude can control After Effects. Click **OK**. If you clicked **Don't Allow** by mistake, go to **System Settings → Privacy & Security → Automation** and turn on **Adobe After Effects** under **Claude**.

Claude then shows the list of compositions. The setup is done.

#### Working with Claude in After Effects

- Describe the result you want in plain words. For example: "Fade in the title layer over the first second" or "Point out any problems in this project".
- Claude makes each change as one undo step. Press **Cmd + Z** (Mac) or **Ctrl + Z** (Windows) in After Effects to undo a change.
- Claude can render a frame to check its work. Ask it to "show me frame 2 seconds of the main comp".
- Claude saves only when you ask, but it can save. Save your own work before you start.
- Do not click in After Effects while Claude is working. Wait for Claude's answer.
- Claude sends project details, such as composition names, layer names and file paths, to Anthropic like any chat content. Keep this in mind for projects under NDA.

**Review only:** to stop Claude from changing anything, add this line under `"env"`, after the `"AE_MCP_ENABLE_EVAL": "0",` line. Then restart Claude Desktop.

```json
"AE_MCP_READONLY": "1",
```

#### If something goes wrong

| What you see                              | What to do                                                                                                                                                                           |
| ----------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **aftereffects** is not in the tools menu | Check step 4 for a missing bracket or comma, or curly quotes. Quit and reopen Claude Desktop.                                                                                        |
| An error that contains `spawn npx ENOENT` | Claude Desktop cannot find Node.js. Install it from nodejs.org (step 1), then restart the computer.                                                                                  |
| On Windows, the connector does not start  | In step 4, change `"command": "npx",` to `"command": "cmd",`. Then add `"/c", "npx",` at the start of the `"args"` list, before `"-y",`.                                             |
| Claude says the request timed out         | Check that After Effects is open with a project, and that step 2 is done. Look for a dialog box in After Effects. It can be hidden behind the main window. Close it, then ask again. |
| `DIALOG_OPEN`                             | After Effects shows a dialog box, for example about missing files. Close it in After Effects, then ask again.                                                                        |
| `FORBIDDEN`                               | The safety settings block that action. This is expected. Ask Claude to do it another way, or ask a developer.                                                                        |

Claude Desktop writes a log file for the connector. A developer can read it if the problem continues:

- Mac: `~/Library/Logs/Claude/mcp-server-aftereffects.log`
- Windows: `%APPDATA%\Claude\logs\mcp-server-aftereffects.log`

#### Update to a new release

When the team announces a new release, open the configuration file again (step 3). In the long URL, change the version in both places, for example `v0.3.2-lx.1` and `0.3.2-lx.1`. Save the file and restart Claude Desktop (step 5).

### What this fork changes

- Every direct dependency is pinned to an exact version. CI fails if a version range comes back (`scripts/check-exact-deps.mjs`).
- Each release tarball carries `npm-shrinkwrap.json`. This lockfile pins every package, direct and transitive, with a sha512 integrity hash. npm obeys it when it installs the tarball and refuses a download that does not match. npm ignores `package-lock.json` in an installed package, which is why the release uses a shrinkwrap.
- `package.json` is marked `"private": true`, so `npm publish` refuses to run.
- Install hints print the local `node "<path>/dist/index.js" install-agent` command, never an npm package name.

### Install (developer reference)

You need Node.js 24 or higher. Pick a release from the [releases page](https://github.com/labxchange/mcp-aftereffects/releases). The examples use `v0.3.2-lx.1`. The tarball URL for it is:

```text
https://github.com/labxchange/mcp-aftereffects/releases/download/v0.3.2-lx.1/labxchange-mcp-aftereffects-0.3.2-lx.1.tgz
```

`npx` downloads the tarball the first time the client starts the server, installs the pinned dependencies, and keeps them in its cache.

#### Claude Desktop

Follow [First-time setup, step by step](#first-time-setup-step-by-step), steps 3 to 5.

#### Claude Code

Claude Code can use the server too. Run this once:

```bash
claude mcp add aftereffects \
  -e AE_MCP_ENABLE_EVAL=0 \
  -e AE_MCP_ALLOW_CATEGORIES=batch,comp,effect,egp,expression,font,footage,item,keyframe,layer,marker,mask,project,property,render,shape,text,timeline,transform,viewer \
  -- npx -y --package=https://github.com/labxchange/mcp-aftereffects/releases/download/v0.3.2-lx.1/labxchange-mcp-aftereffects-0.3.2-lx.1.tgz mcp-aftereffects
```

#### Stricter option: check the checksum first

Each release also has a `SHA256SUMS` file. To install only a tarball whose checksum you checked:

1. Download the tarball and `SHA256SUMS` from the release into one folder.
2. In that folder, run `shasum -a 256 -c SHA256SUMS` (macOS) or `sha256sum -c SHA256SUMS` (Linux). It must print `OK`.
3. In the configuration, use `--package=file:/full/path/to/labxchange-mcp-aftereffects-0.3.2-lx.1.tgz` in place of the URL.

### What the two settings do

- `AE_MCP_ENABLE_EVAL=0` keeps `eval.run` off. `eval.run` runs any ExtendScript with the full rights of After Effects, including file access and shell commands (`system.callSystem`). The server enables it only for the exact value `1`, so `0` is also the default. Set it explicitly so that a copied configuration cannot turn it on by mistake.
- `AE_MCP_ALLOW_CATEGORIES` is an allowlist of operation categories for `ae_do` and `batch.run`. The server refuses any operation outside the list and hides it from `ae_catalog`. The list above leaves out these categories:

| Category   | Why it is left out                                                            |
| ---------- | ----------------------------------------------------------------------------- |
| `eval`     | Arbitrary ExtendScript (`eval.run`).                                          |
| `command`  | `command.execute` runs any After Effects menu command by id.                  |
| `pref`     | `pref.set` and `pref.delete` change After Effects preferences on the machine. |
| `instance` | `instance.start` and `instance.stop` launch and quit After Effects processes. |

Add a category back only for a task that needs it, and remove it again afterwards.

> [!IMPORTANT]
> **What the allowlist does not cover.** It applies only to operations sent through `ae_do` and `batch.run`. The dedicated tools `ae_save_project`, `ae_project_import_json`, `ae_project_export_json` and `ae_render_frame` stay available. The last two write files to any path the AI gives, except the IPC mailbox. The `project`, `footage` and `render` categories can also open, import and write files. For audit-only work, set `AE_MCP_READONLY=1` as well: it blocks every change to the project.

### Release a new version (maintainers)

Each update goes through a reviewed pull request. The release workflow (`.github/workflows/release.yml`) builds the tarball only from a tag on a commit that is on `main`.

Before the first release, turn on **Settings → General → Releases → Enable release immutability** in this repository. After a release is published, nobody can then replace its files or move its tag.

1. Create a branch from `main`.
2. Merge the upstream tag you want, or change one dependency with `npm install <pkg>@<exact-version>`.
3. Read the diff of `package.json` and `package-lock.json`. Check every changed version and `resolved` URL.
4. Set the new version, for example `0.3.3-lx.1`, in `package.json`, `package-lock.json` and `server.json`. Add its section to `CHANGELOG.md`. The release notes come from that section.
5. Run `npm ci --ignore-scripts`, `npm run check`, `npm test` and `npm audit --omit=dev`.
6. Open a pull request and merge it after review.
7. Push the tag on the merged commit: `git tag v0.3.3-lx.1 <merged-commit> && git push origin v0.3.3-lx.1`.
8. Wait for the Release workflow to finish. Then give developers the new tarball URL.

An MCP server that enables AI to control Adobe After Effects.

You can connect MCP-compatible clients such as Claude Code or Claude Desktop to a running instance of After Effects, allowing the AI to handle everything from project inspection and editing to rendering.

There is no need to provide detailed instructions on how to operate After Effects. Simply explain what you want to achieve in natural language, and the AI will check the project status and perform the necessary operations.

**Windows / macOS · After Effects 2024–2026 · Node.js 24+**

> [!CAUTION]
> **This tool directly manipulates After Effects projects via AI.**
>
> The AI can read project contents and modify compositions, layers, effects, keyframes, and more.
>
> Additionally, information the AI reads from the project may be sent to the AI service you are using. This may include composition names, layer names, expressions, keyframes, footage file paths, etc.
>
> If using this for projects under NDA or unreleased works, please check the data retention policy of the AI service you are using and the logs of your MCP client beforehand.
>
> For first-time use, we recommend trying it with a backup or a test .aep file rather than a critical project.

## Capabilities

With mcp-aftereffects, you can request the AI to perform After Effects tasks.

- Inspect project contents
- Investigate compositions and layers
- Edit layers and properties
- Add or modify keyframes
- Edit effects and masks
- Edit text and shapes
- Set expressions
- Save projects
- Create and restore project backups
- Render frames to preview changes

For example, you can give instructions like these:

> "Import this Illustrator file and create some nice-looking text motion."

> "Apply the revisions mentioned in this PDF."

> "Point out any issues in this AEP."

Even for complex tasks, the AI can combine necessary operations while checking the project status.

## Requirements

- Windows or macOS
- Adobe After Effects 2024 / 2025 / 2026
- Node.js 24 or higher
- MCP-compatible client (Claude Code, Claude Desktop, etc.)

No plugins or panels need to be installed within After Effects for the usual setup: one After Effects at a time. Driving several instances at once (`AfterFX.exe -m`) is the one case that needs a small startup script — see [Multiple After Effects Instances](#multiple-after-effects-instances).

### After Effects Settings

In After Effects Preferences, please turn ON the following:

**Preferences → Scripting & Expressions → "Allow Scripts to Write Files and Access Network"**

If this setting is OFF, the AI will not be able to perform operations correctly.

### For macOS

Upon first use, macOS may request permission for the client to control After Effects.

If it is not permitted, go to:

**System Settings → Privacy & Security → Automation**

and allow your MCP client or terminal to control After Effects.

## Quick Start

For LabXchange, use the configuration in [LabXchange fork: install and safe configuration](#labxchange-fork-install-and-safe-configuration). It adds the safety settings that this section leaves out.

No installation is required on the After Effects side as long as you run one After Effects at a time.

First, launch After Effects and open the project you wish to operate on.

Next, register mcp-aftereffects with your MCP client.

### Claude Code

```bash
claude mcp add aftereffects -- npx -y --package=https://github.com/labxchange/mcp-aftereffects/releases/download/v0.3.2-lx.1/labxchange-mcp-aftereffects-0.3.2-lx.1.tgz mcp-aftereffects
```

### Claude Desktop

Add the following to your MCP configuration file:

```json
{
  "mcpServers": {
    "aftereffects": {
      "command": "npx",
      "args": [
        "-y",
        "--package=https://github.com/labxchange/mcp-aftereffects/releases/download/v0.3.2-lx.1/labxchange-mcp-aftereffects-0.3.2-lx.1.tgz",
        "mcp-aftereffects"
      ]
    }
  }
}
```

If you are using other MCP clients, please follow their respective registration methods for MCP servers.

### Read-Only Mode

If you want to inspect or audit project content without making any changes, you can use read-only mode.

Add the following to your MCP client configuration:

```json
{
  "mcpServers": {
    "aftereffects": {
      "command": "npx",
      "args": [
        "-y",
        "--package=https://github.com/labxchange/mcp-aftereffects/releases/download/v0.3.2-lx.1/labxchange-mcp-aftereffects-0.3.2-lx.1.tgz",
        "mcp-aftereffects"
      ],
      "env": {
        "AE_MCP_READONLY": "1"
      }
    }
  }
}
```

You can still investigate the project and render frames for preview.

## Advanced Settings

Usually, no configuration is necessary.

In some environments, such as when After Effects is installed in a non-standard location, additional settings may be required.

### Specifying After Effects Location

If After Effects is not in the standard installation path, you can specify the executable location using `AE_MCP_EXE`.

By default, it automatically searches for After Effects in the order of 2026 → 2025 → 2024.

### Limiting Operation Scope

Using `AE_MCP_ALLOW_CATEGORIES`, you can restrict the types of operations permitted for the AI.

For example, you can limit permissions to only keyframe-related operations depending on your use case.

### Multiple After Effects Instances

After Effects can run several copies at once (`AfterFX.exe -m`), each with its own project. Out of the box the server reaches only the first, normally started copy: instances started with `-m` never receive the scripts it launches. To drive them, install the resident agent once:

```bash
npx -y --package=https://github.com/labxchange/mcp-aftereffects/releases/download/v0.3.2-lx.1/labxchange-mcp-aftereffects-0.3.2-lx.1.tgz mcp-aftereffects install-agent
```

This drops a small startup script into After Effects' user-level `Scripts/Startup` folder (no admin rights needed; run it again after an After Effects update). From the next launch on, every instance — including `-m` ones — serves a mailbox of its own, and the server picks which instance to talk to:

- `AE_MCP_INSTANCE` in the server's `env` names the default instance for the whole session, either by the id the instance was started with or by the project file it has open (`"shotA"`, `"shotA.aep"`, or a full path when two projects share a name).
- Every tool takes an optional `instance` argument to address another instance for a single call.
- `ae_context` and `ae_do instance.list` show what is live.

To name an instance at launch, set `AE_MCP_INSTANCE` in the environment that starts it:

```bat
set AE_MCP_INSTANCE=shotA
"C:\Program Files\Adobe\Adobe After Effects 2026\Support Files\AfterFX.exe" -m
```

An unnamed instance gets a random id (`ae-…`) and can still be addressed by its project file. With exactly one live agent no configuration is needed at all; with several live and none named, calls fail with `NO_INSTANCE` instead of guessing.

The agent keeps polling its mailbox for as long as After Effects runs, server or no server, so the mailbox directory under your per-user temp folder stays the trust boundary for the whole session. The mailbox location is fixed into the startup script when you install it; if you change `AE_MCP_RUNTIME_DIR`, run `install-agent` again (`agent-status` tells you when it is out of date).

### Parallel Work with Worker Instances

The AI can start instances itself. `instance.start` launches a new After Effects, waits for it to register, and can open a **copy** of a project — the safe way to work on something the main instance has open:

1. `instance.start { name: "w1", copyFrom: "<main .aep>" }` — a worker with its own copy
2. Work in it: any tool with `instance: "w1"`
3. `ae_save_project` with `instance: "w1"`
4. `project.merge { path: "<the copy>" }` in the main instance — the copy comes in as a folder; nothing already in the project is touched
5. `instance.stop { name: "w1" }`

Several workers can run at once. Each is a full After Effects, so plan on a few gigabytes of memory per instance.

## Execution of Arbitrary ExtendScript

mcp-aftereffects includes an advanced feature to execute arbitrary ExtendScript for processes that cannot be handled by standard operations.

This feature is **disabled by default**.

> [!CAUTION]
> **Enabling arbitrary ExtendScript allows operations outside of After Effects.**
>
> **This may permit actions that affect your entire computer**, such as file or process manipulation.
>
> This feature is disabled by default. Enable it only if necessary.

To enable it, set the following in your MCP server environment variables:

```json
"env": {
  "AE_MCP_ENABLE_EVAL": "1"
}
```

Use this feature only for advanced processing that cannot be achieved through regular operations or when custom ExtendScript is required.

## Official Releases

> [!NOTE]
> **LabXchange releases are distributed only through [GitHub Releases on labxchange/mcp-aftereffects](https://github.com/labxchange/mcp-aftereffects/releases).**
>
> They are not on npm. Do not trust a package named `@labxchange/mcp-aftereffects` on any registry, or files that claim to be this server from any other location.

## Troubleshooting

### Operations Timeout

Please check the following:

- Is After Effects running?
- Is a project open?
- Is "Allow Scripts to Write Files and Access Network" turned ON?
- On macOS, is the Automation permission enabled?

### `NO_INSTANCE`

The call had no After Effects to go to. Either every running After Effects was started with `-m` and the agent is not installed (see [Multiple After Effects Instances](#multiple-after-effects-instances)), the instance named by `AE_MCP_INSTANCE` / `instance` is not running or is stuck in a dialog, or several agents are live and none was named. The error lists what is live.

### `DIALOG_OPEN` — After Effects Is Showing a Dialog

While After Effects shows a modal dialog, no script runs at all — neither the resident agent nor a `-r` launch. The most common cause is opening a project whose footage or fonts are missing ("N files are missing since you last saved this project"), and the dialog is often hidden behind the main window. The error quotes the dialog's text (on macOS, see below).

- `instance.dialogs` lists the dialogs every running After Effects is showing.
- `instance.dismiss_dialog { id }` closes it with Escape, the dialog's cancel action: a warning is acknowledged, and a question such as "Save changes before closing?" is cancelled rather than answered — nothing is saved or discarded. A dialog you want answered differently has to be clicked by you.
- The agent resumes on its own once the dialog is gone; no restart is needed.
- To avoid the missing-files warning in the first place, start After Effects without a project and open it with `project.open`, which suppresses the dialog.

Dialog detection works on Windows and macOS. On macOS it has two tiers:

- With Accessibility permission for the app that runs the MCP server (System Settings > Privacy & Security > Accessibility — your terminal, or the MCP client app), every dialog is found and its text read, and `instance.dismiss_dialog` works the same way as on Windows: Escape, the cancel action. A "Save changes before closing?" prompt is cancelled (the project stays open and unsaved); a warning or script `alert()` is acknowledged. After Effects is not brought to the front.
- Without that permission, dialogs are only guessed at from the window list: most are found, with empty text (`accessibility: false`), but some — such as the Adobe licensing prompt — are missed, and none can be dismissed from here.

Verified on After Effects 26.5 / macOS 26.4 with the missing-files warning, a script `alert()`, the save prompt and the System Compatibility Report.

### After Effects Stops at a "We detected a crash" Dialog

If an After Effects process was killed (Task Manager, `taskkill`, a crash), the next launch shows the Safe Mode dialog and waits for a click — including instances started by `instance.start`, which then fail with `did not register`. Dismiss the dialog on screen. An instance that quits normally does not trigger it, so prefer `instance.stop` over killing.

### After Effects Not Found

If you have installed After Effects in a non-standard location, please set `AE_MCP_EXE`.

If the issue persists, please report it via an Issue or to @cumuloworks.

## Developer Information

For information regarding internal MCP tools, communication methods with After Effects, ExtendScript, test environments, and how to add custom operations, please refer to the developer documentation.

- `docs/TOOLS.md`
- `CONTRIBUTING.md`

## Contributing

Bug reports, feature requests, and Pull Requests are welcome.

For information on setting up the development environment and the internal architecture, please refer to `CONTRIBUTING.md`.

## License

MIT © 2026 kumo.productions, Inc.

## Trademark

Adobe® and Adobe After Effects® are trademarks of Adobe Inc.

This project is an independent, unofficial tool and is **not affiliated with or endorsed by Adobe**.
