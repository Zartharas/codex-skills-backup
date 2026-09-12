# Execution guidance

## Default command

Check the locally installed executable before conversion:

```sh
markitdown --version
markitdown "input.pdf" -o "output.md"
```

Use a distinct output path. Do not overwrite the source or treat a successful
exit code as proof that all source content was extracted.

## Batch conversion

Convert each named local input separately and preserve a clear source-to-output
mapping. Stop and report a file that fails; do not silently omit it from a
batch result.

## Capability limits

- The default converters are local and format-specific.
- Scanned pages, embedded images, complex tables, slide layouts, and encrypted
  or malformed files can produce incomplete Markdown.
- Audio support can require an available media decoder. Report an absent decoder
  as a limitation rather than changing the system environment without approval.
- Azure Document Intelligence, Azure Content Understanding, and third-party
  plugins can introduce credentials, billing, network access, or data egress.
  Use them only after the user expressly authorizes that path.
- Avoid permissive remote-input conversion for untrusted content. Prefer the
  narrowest local-file conversion path that fits the task.
