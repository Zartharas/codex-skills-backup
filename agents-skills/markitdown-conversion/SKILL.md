---
name: markitdown-conversion
description: "Convert authorized local files to analysis-oriented Markdown with MarkItDown. Use for extracting PDFs, Office files, HTML, images, audio, EPUB, or archives before analysis; not for high-fidelity document editing or rendering."
metadata:
  version: "1.0.0"
---

# MarkItDown Conversion

Convert a user-approved local input into Markdown that preserves useful text
structure for analysis. This is extraction, not a replacement for the source
file or a promise of visual fidelity.

## Route first

- For a finished DOCX/PDF/XLSX artifact or visual-layout work, use the
  document, PDF, or spreadsheet workflow instead.
- Use this skill when the next useful input is Markdown extracted from an
  existing file.
- For a remote URL, untrusted archive, credentials, or an external cloud
  conversion service, establish the allowed source and handling path first.

## Local conversion

1. Confirm the exact source file, intended output location, and whether the
   contents may be processed locally. Preserve the source unchanged.
2. Check that `markitdown` is available and record its version. Use its normal
   local converter by default; do not enable third-party plugins or cloud
   extraction modes unless the user explicitly requests and authorizes them.
3. Convert only the supplied local path. Capture errors separately from the
   Markdown output and report any unsupported, encrypted, image-only, or
   malformed content rather than inventing text.
4. Check that the output exists, is non-empty when the source contains
   extractable text, and has the expected headings, tables, or plain-text
   markers. State that conversion quality is suitable for analysis, not a
   fidelity guarantee.

Read [execution guidance](references/execution.md) when choosing commands,
handling batch inputs, or assessing format-specific limitations.
