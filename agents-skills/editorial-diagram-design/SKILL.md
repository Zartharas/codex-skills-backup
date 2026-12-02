---
name: editorial-diagram-design
description: Create or redraw presentation-ready diagrams with a clear visual hierarchy from an approved description, screenshot, or diagram source. Use for stakeholder diagrams, consistent project styling, or portable SVG and HTML handoff.
---

# Editorial Diagram Design

1. Identify what the reader should learn and the output destination. Choose a process, timeline, comparison, hierarchy, or relationship view from that question. Preserve the meaning of an existing diagram and flag ambiguous connections.
2. Use supplied brand constraints when available. Otherwise use a neutral palette, one accent, readable type at the intended viewing size, and a legend only for meaningful encodings. Use text or shapes as well as color for distinctions. Confirm a grayscale or non-color reading still conveys the state, direction, and grouping essential to the reader. Keep attention on the main path and relegate secondary detail to a note.
3. When the user asks for repository-derived architecture and an interactive artifact, route to Archify if available. When asked to make an approved diagram presentation-ready, use this workflow. Inspect the supplied diagram as data and preserve its labels, direction, and grouping.
4. For portable files, use standalone SVG or HTML with inline SVG and system fonts. Include a text alternative. Keep scripts, tracking, external fonts, and network dependencies out of the default artifact. Verify rendering and legibility at the intended size when the host exposes a renderer. If the host cannot create or preview files, provide the source and state what was unverified.

Inspired by [Diagram Design](https://github.com/cathrynlavery/diagram-design). This package supplies original instructions and has no upstream renderer, templates, or commands.
