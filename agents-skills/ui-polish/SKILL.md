---
name: ui-polish
description: Review or polish the visual hierarchy, typography, spacing, and presentation of an existing app screen, dashboard, or landing page. Use when the user asks for a UI critique, targeted polish, or a redesign of an existing screen.
license: CC-BY-4.0
---

# UI Polish

1. **Inspect.** Read the supplied screenshot or inspect the rendered interface with the available browser. For repo edits, locate the owning components and tokens. Name the user task, primary action, and concrete issues with their locations. Distinguish rendered observations from source-only inferences.
2. **Set direction.** Describe the hierarchy and style in terms of the product and its audience. For a minor cleanup, keep the existing visual system. Present a short proposal before a material change in direction unless the user has already authorized that change. For a critique, stop at findings and recommendations.
3. **Polish.** Make the smallest changes that solve the findings. Start with alignment, spacing, typography, contrast, and actions. Add decoration or imagery only when it helps the user understand the product. Reuse existing components and tokens. Preserve behavior, content claims, brand, and accessibility. Keep styling or copy that already works.
4. **Check.** When editing, compare the rendered result at the relevant sizes and inspect the affected states, including keyboard focus and contrast where applicable. Test the primary interaction if the edit touches it. With only a screenshot, deliver an annotated critique or design brief. State which checks required unavailable tools or source.

Use the host's available file and browser tools. A public URL is review input and does not authorize changes to the live site. Route diagram deliverables to the diagram workflow and prose-only edits to the relevant writing workflow.

When a change affects responsive layout or interactive controls, check reflow,
visible focus, and target sizes against the relevant [WCAG 2.2 criteria](https://www.w3.org/WAI/WCAG22/quickref/).
Record the viewport and input method used. A screenshot alone cannot establish keyboard accessibility.

Adapted from [Unslop by Damir Sokolovsky](https://github.com/heydamir/unslop), licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). This edition condenses the audit and polish workflow for Codex and ChatGPT and omits upstream scripts, video, and fixed style rules.
