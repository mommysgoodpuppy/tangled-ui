# Agent Guide

## Editing & Agent Tools

- Edits: When making code changes, do not use terminal commands to edit files (for example `echo`, `sed`, or PowerShell file-editing commands). Instead, invoke the built-in `apply_patch` tool directly.
  - `apply_patch` is a special internal tool provided by the Codex runtime — it requires no installation and must not be called through a shell pipeline.
  - Emit unified diff patches and pass them to `apply_patch`; the runtime applies them directly. Example:
    `apply_patch "*** Begin Patch\n*** Update File: path/to/file.ext\n@@\n-old\n+new\n*** End Patch"`
  - This is the default workflow. It is cross‑platform, avoids shell quoting issues, and is the most reliable way to edit files.
  - Verified: `apply_patch` works as an internal tool in this environment; patches apply successfully.
- Planning: Use the plan tool to track steps; keep exactly one step `in_progress` at a time.
- Issues: If any agent tool fails (`apply_patch`/plan), stop and report immediately for troubleshooting.

## Search & Read

- File search: Use `rg` for code searches. Example: `rg -n "tokenize" src/`.
- File read (PowerShell): `cat` (`Get-Content`) with bounds. Examples: `Get-Content file -TotalCount 200`, `Get-Content file -Tail 200`.
- File read (WSL): `head`, `tail`, `sed -n 'start,endp'`, or `cat` from `/usr/bin` as needed.
- Pager (WSL): `less` is available; use it when pagination is useful. For automated reads, prefer bounded outputs.
- Structured processing: prefer `python -c "…"` from PowerShell; for multi-line scripts use WSL here-docs: `bash -lc 'python3 - <<"PY"\n…\nPY'`.