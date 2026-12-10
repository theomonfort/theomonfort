---
title: Copilot Fusion
titleEn: Copilot Fusion
summary: From model selection to task fitness and multi-model workflow orchestration.
icon: /theomonfort/github-copilot-white-icon.svg
color: cyan
order: 2.5
category: introduction
related: ['github-copilot']
---

## How to choose the right model

<div class="cfx-slide cfx-selection" data-source-slide="2">
<div class="cfx-selection-grid" role="list" aria-label="Three model selection lenses">
<div class="cfx-selection-card" role="listitem">
<p>Intuition or<br />Standard Model</p>
</div>
<div class="cfx-selection-card" role="listitem">
<p>Evaluation</p>
</div>
<div class="cfx-selection-card" role="listitem">
<p>Model Provider<br />Card</p>
</div>
</div>
</div>

## How to choose the right model

<div class="cfx-slide cfx-radars" data-source-slide="3">
<div class="cfx-radar-grid">
<svg class="cfx-radar-svg" role="img" aria-label="Claude Opus 5.5 radar chart" viewBox="0 0 520 600" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" overflow="hidden"><rect x="0" y="0" width="520" height="600" fill="#FCFCFB"/><image x="121" y="24" width="28" height="28" xlink:href="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI1MTIiIGhlaWdodD0iNTEyIiBzaGFwZS1yZW5kZXJpbmc9Imdlb21ldHJpY1ByZWNpc2lvbiIgdGV4dC1yZW5kZXJpbmc9Imdlb21ldHJpY1ByZWNpc2lvbiIgaW1hZ2UtcmVuZGVyaW5nPSJvcHRpbWl6ZVF1YWxpdHkiIGZpbGwtcnVsZT0iZXZlbm9kZCIgY2xpcC1ydWxlPSJldmVub2RkIiB2aWV3Qm94PSIwIDAgNTEyIDUxMiI+PHJlY3QgZmlsbD0iI0NDOUI3QSIgd2lkdGg9IjUxMiIgaGVpZ2h0PSI1MTIiIHJ4PSIxMDQuMTg3IiByeT0iMTA1LjA0MiIvPjxwYXRoIGZpbGw9IiMxRjFGMUUiIGZpbGwtcnVsZT0ibm9uemVybyIgZD0iTTMxOC42NjMgMTQ5Ljc4N2gtNDMuMzY4bDc4Ljk1MiAyMTIuNDIzIDQzLjM2OC4wMDQtNzguOTUyLTIxMi40Mjd6bS0xMjUuMzI2IDBsLTc4Ljk1MiAyMTIuNDI3aDQ0LjI1NWwxNS45MzItNDQuNjA4IDgyLjg0Ni0uMDA0IDE2LjEwNyA0NC42MTJoNDQuMjU1bC03OS4xMjYtMjEyLjQyN2gtNDUuMzE3em0tNC4yNTEgMTI4LjM0MWwyNi45MS03NC43MDEgMjcuMDgzIDc0LjcwMWgtNTMuOTkzeiIvPjwvc3ZnPgo="></image><text fill="#0B0B0B" font-family="-apple-system,BlinkMacSystemFont,Segoe UI,Helvetica,Arial,Arial" font-weight="600" font-size="22" text-anchor="middle" x="274" y="44">Claude Opus 5.5</text><text fill="#8A8984" font-family="-apple-system,BlinkMacSystemFont,Segoe UI,Helvetica,Arial,Arial" font-size="14" text-anchor="middle" x="260" y="68">anthropic/claude-opus-5.5-20260921</text><path d="M260 258 289.4 275 289.4 309 260 326 230.6 309 230.6 275Z" stroke="#D9D8D3" stroke-width="1" fill="none"/><path d="M260 224 318.9 258 318.9 326 260 360 201.1 326 201.1 258Z" stroke="#D9D8D3" stroke-width="1" fill="none"/><path d="M260 190 348.3 241 348.3 343 260 394 171.7 343 171.7 241Z" stroke="#D9D8D3" stroke-width="1" fill="none"/><path d="M260 156 377.8 224 377.8 360 260 428 142.2 360 142.2 224Z" stroke="#D9D8D3" stroke-width="1" fill="none"/><path d="M260 122 407.2 207 407.2 377 260 462 112.8 377 112.8 207Z" stroke="#D9D8D3" stroke-width="1.5" fill="none"/><line x1="260" y1="292" x2="260" y2="122" stroke="#D9D8D3" stroke-width="1"/><line x1="260" y1="292" x2="407.2" y2="207" stroke="#D9D8D3" stroke-width="1"/><line x1="260" y1="292" x2="407.2" y2="377" stroke="#D9D8D3" stroke-width="1"/><line x1="260" y1="292" x2="260" y2="462" stroke="#D9D8D3" stroke-width="1"/><line x1="260" y1="292" x2="112.8" y2="377" stroke="#D9D8D3" stroke-width="1"/><line x1="260" y1="292" x2="112.8" y2="207" stroke="#D9D8D3" stroke-width="1"/><text fill="#8A8984" font-family="-apple-system,BlinkMacSystemFont,Segoe UI,Helvetica,Arial,Arial" font-size="12" x="266" y="262">1</text><text fill="#8A8984" font-family="-apple-system,BlinkMacSystemFont,Segoe UI,Helvetica,Arial,Arial" font-size="12" x="266" y="194">3</text><text fill="#8A8984" font-family="-apple-system,BlinkMacSystemFont,Segoe UI,Helvetica,Arial,Arial" font-size="12" x="266" y="126">5</text><path d="M260 122 407.2 207 348.3 343 260 462 171.7 343 171.7 241Z" stroke="#2A78D6" stroke-width="2" stroke-linejoin="round" fill="#2A78D6" fill-opacity="0.18"/><circle cx="260" cy="122" r="5" stroke="#FCFCFB" stroke-width="2" fill="#2A78D6"/><circle cx="407.2" cy="207" r="5" stroke="#FCFCFB" stroke-width="2" fill="#2A78D6"/><circle cx="348.3" cy="343" r="5" stroke="#FCFCFB" stroke-width="2" fill="#2A78D6"/><circle cx="260" cy="462" r="5" stroke="#FCFCFB" stroke-width="2" fill="#2A78D6"/><circle cx="171.7" cy="343" r="5" stroke="#FCFCFB" stroke-width="2" fill="#2A78D6"/><circle cx="171.7" cy="241" r="5" stroke="#FCFCFB" stroke-width="2" fill="#2A78D6"/><text fill="#52514E" font-family="-apple-system,BlinkMacSystemFont,Segoe UI,Helvetica,Arial,Arial" font-size="16" text-anchor="middle" x="260" y="98"><tspan x="260" dy="0">Correctness</tspan><tspan fill="#0B0B0B" font-weight="700" x="260" dy="19">5 / 5</tspan></text><text fill="#52514E" font-family="-apple-system,BlinkMacSystemFont,Segoe UI,Helvetica,Arial,Arial" font-size="16" text-anchor="start" x="426.3" y="194"><tspan x="426.3" dy="0">Narrative</tspan><tspan fill="#0B0B0B" font-weight="700" x="426.3" dy="19">5 / 5</tspan></text><text fill="#52514E" font-family="-apple-system,BlinkMacSystemFont,Segoe UI,Helvetica,Arial,Arial" font-size="16" text-anchor="start" x="426.3" y="392"><tspan x="426.3" dy="0">Visual</tspan><tspan fill="#0B0B0B" font-weight="700" x="426.3" dy="19">3 / 5</tspan></text><text fill="#52514E" font-family="-apple-system,BlinkMacSystemFont,Segoe UI,Helvetica,Arial,Arial" font-size="16" text-anchor="middle" x="260" y="482"><tspan x="260" dy="0">Data-viz</tspan><tspan x="260" dy="18">approach</tspan><tspan fill="#0B0B0B" font-weight="700" x="260" dy="19">5 / 5</tspan></text><text fill="#52514E" font-family="-apple-system,BlinkMacSystemFont,Segoe UI,Helvetica,Arial,Arial" font-size="16" text-anchor="end" x="93.7" y="392"><tspan x="93.7" dy="0">Speed</tspan><tspan fill="#0B0B0B" font-weight="700" x="93.7" dy="19">3 / 5</tspan></text><text fill="#52514E" font-family="-apple-system,BlinkMacSystemFont,Segoe UI,Helvetica,Arial,Arial" font-size="16" text-anchor="end" x="93.7" y="194"><tspan x="93.7" dy="0">Cost</tspan><tspan fill="#0B0B0B" font-weight="700" x="93.7" dy="19">3 / 5</tspan></text><text fill="#8A8984" font-family="-apple-system,BlinkMacSystemFont,Segoe UI,Helvetica,Arial,Arial" font-size="13" text-anchor="end" x="504" y="586">unicornds.org · data-viz benchmark 2026</text></svg>
<svg class="cfx-radar-svg" role="img" aria-label="Gemini 3.7 Flash radar chart" viewBox="0 0 520 600" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" overflow="hidden"><rect x="0" y="0" width="520" height="600" fill="#FCFCFB"/><image x="114" y="24" width="28" height="28" xlink:href="data:image/svg+xml;base64,PHN2ZyBmaWxsPSJub25lIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxNiIgaGVpZ2h0PSIxNiIgdmlld0JveD0iMCAwIDE2IDE2Ij48cGF0aCBkPSJNMTYgOC4wMTZBOC41MjIgOC41MjIgMCAwMDguMDE2IDE2aC0uMDMyQTguNTIxIDguNTIxIDAgMDAwIDguMDE2di0uMDMyQTguNTIxIDguNTIxIDAgMDA3Ljk4NCAwaC4wMzJBOC41MjIgOC41MjIgMCAwMDE2IDcuOTg0di4wMzJ6IiBmaWxsPSJ1cmwoI3ByZWZpeF9fcGFpbnQwX3JhZGlhbF85ODBfMjAxNDcpIi8+PGRlZnM+PHJhZGlhbEdyYWRpZW50IGlkPSJwcmVmaXhfX3BhaW50MF9yYWRpYWxfOTgwXzIwMTQ3IiBjeD0iMCIgY3k9IjAiIHI9IjEiIGdyYWRpZW50VW5pdHM9InVzZXJTcGFjZU9uVXNlIiBncmFkaWVudFRyYW5zZm9ybT0ibWF0cml4KDE2LjEzMjYgNS40NTUzIC00My43MDA0NSAxMjkuMjMyMiAxLjU4OCA2LjUwMykiPjxzdG9wIG9mZnNldD0iLjA2NyIgc3RvcC1jb2xvcj0iIzkxNjhDMCIvPjxzdG9wIG9mZnNldD0iLjM0MyIgc3RvcC1jb2xvcj0iIzU2ODREMSIvPjxzdG9wIG9mZnNldD0iLjY3MiIgc3RvcC1jb2xvcj0iIzFCQTFFMyIvPjwvcmFkaWFsR3JhZGllbnQ+PC9kZWZzPjwvc3ZnPgo="></image><text fill="#0B0B0B" font-family="-apple-system,BlinkMacSystemFont,Segoe UI,Helvetica,Arial,Arial" font-weight="600" font-size="22" text-anchor="middle" x="274" y="44">Gemini 3.7 Flash</text><text fill="#8A8984" font-family="-apple-system,BlinkMacSystemFont,Segoe UI,Helvetica,Arial,Arial" font-size="14" text-anchor="middle" x="260" y="68">google/gemini-3.7-flash-20260813</text><path d="M260 258 289.4 275 289.4 309 260 326 230.6 309 230.6 275Z" stroke="#D9D8D3" stroke-width="1" fill="none"/><path d="M260 224 318.9 258 318.9 326 260 360 201.1 326 201.1 258Z" stroke="#D9D8D3" stroke-width="1" fill="none"/><path d="M260 190 348.3 241 348.3 343 260 394 171.7 343 171.7 241Z" stroke="#D9D8D3" stroke-width="1" fill="none"/><path d="M260 156 377.8 224 377.8 360 260 428 142.2 360 142.2 224Z" stroke="#D9D8D3" stroke-width="1" fill="none"/><path d="M260 122 407.2 207 407.2 377 260 462 112.8 377 112.8 207Z" stroke="#D9D8D3" stroke-width="1.5" fill="none"/><line x1="260" y1="292" x2="260" y2="122" stroke="#D9D8D3" stroke-width="1"/><line x1="260" y1="292" x2="407.2" y2="207" stroke="#D9D8D3" stroke-width="1"/><line x1="260" y1="292" x2="407.2" y2="377" stroke="#D9D8D3" stroke-width="1"/><line x1="260" y1="292" x2="260" y2="462" stroke="#D9D8D3" stroke-width="1"/><line x1="260" y1="292" x2="112.8" y2="377" stroke="#D9D8D3" stroke-width="1"/><line x1="260" y1="292" x2="112.8" y2="207" stroke="#D9D8D3" stroke-width="1"/><text fill="#8A8984" font-family="-apple-system,BlinkMacSystemFont,Segoe UI,Helvetica,Arial,Arial" font-size="12" x="266" y="262">1</text><text fill="#8A8984" font-family="-apple-system,BlinkMacSystemFont,Segoe UI,Helvetica,Arial,Arial" font-size="12" x="266" y="194">3</text><text fill="#8A8984" font-family="-apple-system,BlinkMacSystemFont,Segoe UI,Helvetica,Arial,Arial" font-size="12" x="266" y="126">5</text><path d="M260 156 377.8 224 407.2 377 260 360 112.8 377 142.2 224Z" stroke="#2A78D6" stroke-width="2" stroke-linejoin="round" fill="#2A78D6" fill-opacity="0.18"/><circle cx="260" cy="156" r="5" stroke="#FCFCFB" stroke-width="2" fill="#2A78D6"/><circle cx="377.8" cy="224" r="5" stroke="#FCFCFB" stroke-width="2" fill="#2A78D6"/><circle cx="407.2" cy="377" r="5" stroke="#FCFCFB" stroke-width="2" fill="#2A78D6"/><circle cx="260" cy="360" r="5" stroke="#FCFCFB" stroke-width="2" fill="#2A78D6"/><circle cx="112.8" cy="377" r="5" stroke="#FCFCFB" stroke-width="2" fill="#2A78D6"/><circle cx="142.2" cy="224" r="5" stroke="#FCFCFB" stroke-width="2" fill="#2A78D6"/><text fill="#52514E" font-family="-apple-system,BlinkMacSystemFont,Segoe UI,Helvetica,Arial,Arial" font-size="16" text-anchor="middle" x="260" y="98"><tspan x="260" dy="0">Correctness</tspan><tspan fill="#0B0B0B" font-weight="700" x="260" dy="19">4 / 5</tspan></text><text fill="#52514E" font-family="-apple-system,BlinkMacSystemFont,Segoe UI,Helvetica,Arial,Arial" font-size="16" text-anchor="start" x="426.3" y="194"><tspan x="426.3" dy="0">Narrative</tspan><tspan fill="#0B0B0B" font-weight="700" x="426.3" dy="19">4 / 5</tspan></text><text fill="#52514E" font-family="-apple-system,BlinkMacSystemFont,Segoe UI,Helvetica,Arial,Arial" font-size="16" text-anchor="start" x="426.3" y="392"><tspan x="426.3" dy="0">Visual</tspan><tspan fill="#0B0B0B" font-weight="700" x="426.3" dy="19">5 / 5</tspan></text><text fill="#52514E" font-family="-apple-system,BlinkMacSystemFont,Segoe UI,Helvetica,Arial,Arial" font-size="16" text-anchor="middle" x="260" y="482"><tspan x="260" dy="0">Data-viz</tspan><tspan x="260" dy="18">approach</tspan><tspan fill="#0B0B0B" font-weight="700" x="260" dy="19">2 / 5</tspan></text><text fill="#52514E" font-family="-apple-system,BlinkMacSystemFont,Segoe UI,Helvetica,Arial,Arial" font-size="16" text-anchor="end" x="93.7" y="392"><tspan x="93.7" dy="0">Speed</tspan><tspan fill="#0B0B0B" font-weight="700" x="93.7" dy="19">5 / 5</tspan></text><text fill="#52514E" font-family="-apple-system,BlinkMacSystemFont,Segoe UI,Helvetica,Arial,Arial" font-size="16" text-anchor="end" x="93.7" y="194"><tspan x="93.7" dy="0">Cost</tspan><tspan fill="#0B0B0B" font-weight="700" x="93.7" dy="19">4 / 5</tspan></text><text fill="#8A8984" font-family="-apple-system,BlinkMacSystemFont,Segoe UI,Helvetica,Arial,Arial" font-size="13" text-anchor="end" x="504" y="586">unicornds.org · data-viz benchmark 2026</text></svg>
</div>
</div>

## Average new model releases per month

<div class="cfx-slide cfx-releases" data-source-slide="4">
<figure class="cfx-release-panel">
<svg class="cfx-release-chart" viewBox="0 0 1160 606" role="img" aria-label="New model releases per year: 2022 0, 2023 4, 2024 6, 2025 7, 2026 YTD 16">
<defs><linearGradient id="cfx-bar-en" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3b3b3b"/><stop offset="1" stop-color="#161616"/></linearGradient><linearGradient id="cfx-bar-ytd-en" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#232323"/><stop offset="1" stop-color="#121212"/></linearGradient></defs>
<rect width="1160" height="606" fill="#0a0a0a"/>
<text class="cfx-release-claim" x="580" y="50" text-anchor="middle">&gt;5x faster since 2023</text>
<g class="cfx-release-grid"><path d="M62 94H1088M62 196H1088M62 298H1088M62 400H1088"/></g>
<rect x="319" y="414" width="102" height="95" rx="12" fill="url(#cfx-bar-en)"/>
<rect x="524" y="369" width="102" height="140" rx="12" fill="url(#cfx-bar-en)"/>
<rect x="729" y="347" width="102" height="162" rx="12" fill="url(#cfx-bar-en)"/>
<rect x="935" y="148" width="102" height="361" rx="12" fill="url(#cfx-bar-ytd-en)"/>
<rect x="62" y="500" width="1026" height="110" fill="#0a0a0a"/>
<path class="cfx-release-baseline" d="M62 501.5H1088"/>
<g class="cfx-release-value" text-anchor="middle"><text x="164" y="484">0</text><text x="370" y="394">4</text><text x="575" y="349">6</text><text x="780" y="327">7</text><text x="985" y="128">16</text></g>
<g class="cfx-release-year" text-anchor="middle"><text x="164" y="531">2022</text><text x="370" y="531">2023</text><text x="575" y="531">2024</text><text x="780" y="531">2025</text><text x="985" y="531">2026 <tspan class="cfx-ytd">YTD</tspan></text></g>
</svg>
</figure>
<p class="cfx-release-source">Source: aireleasetracker.com, November 7, 2026</p>
</div>

## <span class="fusion-title">Copilot Fusion</span> <span class="fusion-links"><a class="h2-doc" href="https://docs.github.com/en/copilot/concepts/models/copilot-fusion" target="_blank" rel="noopener noreferrer">📖 Docs</a><a class="h2-doc" href="https://github.blog/ai-and-ml/github-copilot/project-hydrafusion-frontier-quality-via-multi-model-orchestration/" target="_blank" rel="noopener noreferrer">Project HydraFusion ↗</a><a class="h2-doc" href="https://blog.github.com/ai-and-ml/copilot-fusion-1-among-coding-agents-at-one-third-the-cost/#the-independent-numbers" target="_blank" rel="noopener noreferrer">Dec 7 report ↗</a><a class="h2-doc" href="https://www.tbench.ai/" target="_blank" rel="noopener noreferrer">Terminal-Bench ↗</a><a class="h2-doc" href="https://benchmarks.github.com/?utm_source=benchmark-changelog-benchmark-site-2&amp;utm_medium=changelog&amp;utm_campaign=ignite-nov-2026" target="_blank" rel="noopener noreferrer">GitHub Benchmarks ↗</a></span>

<div class="fusion-slide fusion-overview">
<div class="fusion-value-grid">
<div class="fusion-features">
<div class="fusion-feature"><span>01</span><div><strong>Just choose the effort level</strong><p>Fusion picks models to reduce cost, rework and manual switching.</p></div></div>
<div class="fusion-feature"><span>02</span><div><strong>A plan for every request</strong><p>Scores <b>reasoning, coding, debugging and tool use</b> to pick a workflow, models and reasoning effort.</p></div></div>
<div class="fusion-feature"><span>03</span><div><strong>Better, faster, cheaper</strong><p>Fusion Max led both benchmarks shown here in December 2026.</p></div></div>
</div>
<div class="fusion-metrics" aria-label="Benchmark results">
<div class="fusion-metric"><strong>#1 <small>of 17 agents</small></strong><span>Coding Agent Index v2.1</span><span class="fusion-micro">Fusion Max: 60 (Artificial Analysis, Dec 4, 2026).</span></div>
<div class="fusion-metric"><strong>#1</strong><span>Terminal-Bench 4.1</span><span class="fusion-micro">71.2%, +5.4 pts vs #2; &lt;½ the cost of Opus 5.5 Max (Dec 10, 2026).</span></div>
<div class="fusion-metric"><strong>55%</strong><span>Less time per task (v2.1)</span><span class="fusion-micro">30 vs 66 min (Claude Code + Opus 5.5 Max).</span></div>
<div class="fusion-metric"><strong>67%</strong><span>Lower API cost per task (v2.1)</span><span class="fusion-micro">$4.13 vs $12.61 (Claude Code + Opus 5.5 Max).</span></div>
</div>
</div>
<p class="fusion-availability"><strong>GA, 2026-10-28.</strong> VS Code / Copilot CLI / Copilot App / JetBrains.</p>
</div>

## From selection to orchestration <a class="h2-doc" href="https://docs.github.com/en/copilot/concepts/models/copilot-fusion" target="_blank" rel="noopener noreferrer">📖 Docs</a>

<div class="cfx-slide cfx-evolution" data-source-slide="7" lang="en" aria-label="From Selection to Orchestration">
<svg class="cfx-evolution__svg" viewBox="0 105 1000 355" role="img" aria-label="Four-stage evolution timeline from January to October 2026">
<text class="cfx-date" x="48" y="146">Jan 2026</text>
<text class="cfx-stage" x="48" y="178">Auto V1</text>
<circle class="cfx-dot" cx="66.5" cy="284.5" r="10.5"></circle>
<polygon class="cfx-arrow" points="88,280 122,280 122,277 133,285 122,293 122,290 88,290"></polygon>
<rect class="cfx-model-off" x="153" y="233" width="43" height="33" rx="3"></rect>
<rect class="cfx-model-on" x="153" y="274" width="43" height="33" rx="3"></rect>
<rect class="cfx-model-off" x="153" y="315" width="43" height="33" rx="3"></rect>
<text class="cfx-check" x="164" y="297">✓</text>
<text class="cfx-caption" x="48" y="404">Availability</text>
<text class="cfx-date" x="272" y="146">May 2026</text>
<text class="cfx-stage" x="272" y="178">Auto V2 / HyDRA</text>
<polygon class="cfx-diamond" points="302,265 324,287 302,309 280,287"></polygon>
<circle class="cfx-dot-green" cx="302" cy="287" r="6"></circle>
<polygon class="cfx-arrow" points="334,282 358,282 358,279 368,286.5 358,294 358,291 334,291"></polygon>
<rect class="cfx-model-on" x="384" y="270" width="49" height="33" rx="3"></rect>
<rect class="cfx-line" x="288" y="324" width="18" height="4"></rect>
<rect class="cfx-line" x="288" y="333" width="29" height="4"></rect>
<rect class="cfx-line" x="288" y="341" width="12" height="4"></rect>
<text class="cfx-caption" x="272" y="404">Task fitness</text>
<polygon class="cfx-chevron" points="236,278 253,292 236,306"></polygon>
<polygon class="cfx-chevron" points="478,276 495,290 478,304"></polygon>
<polygon class="cfx-chevron" points="722,268 739,282 722,296"></polygon>
<text class="cfx-date" x="527" y="146">Aug 2026</text>
<text class="cfx-stage" x="527" y="178">HydraFusion</text>
<rect class="cfx-board" x="532" y="241" width="165" height="102" rx="7"></rect>
<polygon class="cfx-board-outline" points="561,270 576,286 561,302 546,286"></polygon>
<circle class="cfx-dot-green" cx="553" cy="286" r="4"></circle>
<polygon class="cfx-arrow" points="571,282 587,282 587,279 594,286 587,293 587,290 571,290"></polygon>
<rect class="cfx-model-on" x="595" y="264" width="28" height="22" rx="3"></rect>
<rect class="cfx-model-off-green" x="632" y="264" width="28" height="22" rx="3"></rect>
<rect class="cfx-model-on" x="632" y="298" width="28" height="22" rx="3"></rect>
<polygon class="cfx-arrow" points="620,271 628,271 628,269 632,274 628,279 628,277 620,277"></polygon>
<polygon class="cfx-arrow" points="641,285 647,285 647,293 650,293 644,297 638,293 641,293"></polygon>
<polygon class="cfx-arrow" points="631,304 603,304 603,302 597,307 603,312 603,310 631,310"></polygon>
<text class="cfx-caption cfx-caption--narrow" x="527" y="404">
<tspan x="527" dy="0">Task fitness and</tspan>
<tspan x="527" dy="24">workflows</tspan>
</text>
<text class="cfx-date" x="772" y="145">Oct 2026</text>
<text class="cfx-stage" x="772" y="177">Copilot Fusion</text>
<rect class="cfx-board" x="773" y="241" width="165" height="102" rx="7"></rect>
<polygon class="cfx-board-outline" points="802,270 817,286 802,302 787,286"></polygon>
<circle class="cfx-dot-green" cx="794" cy="286" r="4"></circle>
<polygon class="cfx-arrow" points="812,282 828,282 828,279 835,286 828,293 828,290 812,290"></polygon>
<rect class="cfx-model-on" x="836" y="264" width="28" height="22" rx="3"></rect>
<rect class="cfx-model-off-green" x="873" y="264" width="28" height="22" rx="3"></rect>
<rect class="cfx-model-on" x="873" y="298" width="28" height="22" rx="3"></rect>
<polygon class="cfx-arrow" points="861,271 869,271 869,269 873,274 869,279 869,277 861,277"></polygon>
<polygon class="cfx-arrow" points="882,285 888,285 888,293 891,293 885,297 879,293 882,293"></polygon>
<polygon class="cfx-arrow" points="871,304 843,304 843,302 837,307 843,312 843,310 871,310"></polygon>
<text class="cfx-caption" x="769" y="404">Fine-tuning</text>
</svg>
</div>

## Task fitness

<div class="cfx-slide cfx-task" data-source-slide="8">
<svg class="cfx-task__svg" viewBox="0 200 1671 584" role="img" aria-label="HYDRA scores the user prompt on four dimensions, then cost-aware selection picks gpt-5.4-mini">
<rect class="cfx-hydra-bg" x="0" y="200" width="1671" height="584"/>
<rect class="cfx-hydra-card" x="74" y="250" width="276" height="477" rx="10"/>
<text class="cfx-hydra-title" x="212" y="313">User Prompt</text>
<g class="cfx-hydra-quote" text-anchor="middle"><text x="212" y="382">"Write a python</text><text x="212" y="412">script to implement</text><text x="212" y="441">fibonacci series"</text></g>
<text class="cfx-hydra-heading" x="627" y="241">HYDRA Scores</text>
<g class="cfx-hydra-score"><rect class="cfx-hydra-card" x="451" y="263" width="352" height="94" rx="4"/><text class="cfx-hydra-icon" x="489" y="315">🧠</text><text class="cfx-hydra-label" x="533" y="314">Reasoning</text><text class="cfx-hydra-value" x="785" y="323" fill="#b48cf2" font-size="42">0.08</text><rect class="cfx-hydra-track" x="470" y="333" width="313" height="9"/><rect x="470" y="333" width="25" height="9" fill="#b48cf2"/></g>
<g class="cfx-hydra-score"><rect class="cfx-hydra-card" x="451" y="376" width="352" height="94" rx="4"/><text class="cfx-hydra-icon" x="489" y="428">💻</text><text class="cfx-hydra-label" x="533" y="427">Code Gen</text><text class="cfx-hydra-value" x="785" y="436" fill="#58a6ff" font-size="36">0.72</text><rect class="cfx-hydra-track" x="470" y="446" width="313" height="9"/><rect x="470" y="446" width="225" height="9" fill="#58a6ff"/></g>
<g class="cfx-hydra-score"><rect class="cfx-hydra-card" x="451" y="489" width="352" height="94" rx="4"/><text class="cfx-hydra-icon" x="489" y="541">🔍</text><text class="cfx-hydra-label" x="533" y="540">Debugging</text><text class="cfx-hydra-value" x="785" y="549" fill="#f0883e" font-size="36">0.05</text><rect class="cfx-hydra-track" x="470" y="559" width="313" height="9"/><rect x="470" y="559" width="16" height="9" fill="#f0883e"/></g>
<g class="cfx-hydra-score"><rect class="cfx-hydra-card" x="451" y="602" width="352" height="94" rx="4"/><text class="cfx-hydra-icon" x="489" y="654">🔧</text><text class="cfx-hydra-label" x="533" y="653">Tool Use</text><text class="cfx-hydra-value" x="785" y="662" fill="#3fb950" font-size="36">0.03</text><rect class="cfx-hydra-track" x="470" y="672" width="313" height="9"/><rect x="470" y="672" width="9" height="9" fill="#3fb950"/></g>
<rect class="cfx-hydra-card" x="903" y="250" width="351" height="477" rx="10"/>
<g class="cfx-hydra-title"><text x="1078" y="313">Cost-Aware</text><text x="1078" y="350">Selection</text></g>
<g class="cfx-hydra-models">
<circle class="cfx-hydra-radio" cx="966" cy="414.0" r="7"/><text x="987" y="421.0">gpt-5.4</text>
<circle class="cfx-hydra-radio" cx="966" cy="461.8" r="7"/><text x="987" y="468.8">gpt-5.3-codex</text>
<circle cx="964" cy="509.6" r="4.5" fill="#3fb950"/><text class="cfx-hydra-selected" x="981" y="516.6">gpt-5.4-mini</text>
<circle class="cfx-hydra-radio" cx="966" cy="557.4" r="7"/><text x="987" y="564.4">claude-sonnet-4.6</text>
<circle class="cfx-hydra-radio" cx="966" cy="605.2" r="7"/><text x="987" y="612.2">claude-haiku-4.5</text>
</g>
<rect class="cfx-hydra-card" x="1355" y="325" width="251" height="313" rx="10"/>
<text class="cfx-hydra-pick" x="1480" y="415">gpt-5.4-mini</text>
<g class="cfx-hydra-checks" text-anchor="middle"><text x="1480" y="481">✓ Fast</text><text x="1480" y="509">✓ Cheap</text><text x="1480" y="537">✓ Sufficient for task</text></g>
<path class="cfx-hydra-arrow" d="M380 490H422M412 481L423 490L412 499"/>
<path class="cfx-hydra-arrow" d="M832 490H874M864 481L875 490L864 499"/>
<path class="cfx-hydra-arrow" d="M1284 490H1326M1316 481L1327 490L1316 499"/>
</svg>
</div>

## Three workflow orchestration patterns <a class="h2-doc" href="https://docs.github.com/en/copilot/concepts/models/copilot-fusion" target="_blank" rel="noopener noreferrer">📖 Docs</a>

<div class="cfx-slide cfx-workflows" data-source-slide="11">
<svg class="cfx-workflow-diagram" viewBox="0 0 1120 470" role="img" aria-labelledby="cfx-en-11-title cfx-en-11-desc">
<title id="cfx-en-11-title">Three workflow orchestration patterns</title>
<desc id="cfx-en-11-desc">Single routes a request through a model to an answer. Cascade judges a first pass, then accepts it or escalates to a stronger model.</desc>
<defs><marker id="cfx-en-11-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="10" markerHeight="10" orient="auto-start-reverse" markerUnits="userSpaceOnUse"><path d="M1 1L9 5L1 9Z" class="cfx-arrowhead"/></marker></defs>
<path class="cfx-lane-divider" d="M0 128H1120M0 334H1120"/>
<text class="cfx-lane-name cfx-green" x="0" y="44">Single</text>
<text class="cfx-lane-desc" x="0" y="80"><tspan x="0" dy="0">Most traffic</tspan></text>
<text class="cfx-lane-name cfx-orange" x="0" y="182">Cascade</text>
<text class="cfx-lane-desc" x="0" y="216"><tspan x="0" dy="0">Use when it</tspan><tspan x="0" dy="25">changes the outcome</tspan></text>
<g class="cfx-node cfx-green"><rect x="253" y="38" width="164" height="58"/><text x="335" y="74">Request</text></g>
<g class="cfx-node cfx-grey"><rect x="510" y="38" width="164" height="58"/><text x="592" y="74">Model</text></g>
<g class="cfx-node cfx-green"><rect x="766" y="38" width="164" height="58"/><text x="848" y="74">Answer</text></g>
<g class="cfx-wire" marker-end="url(#cfx-en-11-arrow)"><path d="M417 67H502"/><path d="M674 67H758"/></g>
<g class="cfx-node cfx-orange"><rect x="251" y="196" width="166" height="58"/><text x="334" y="232">First pass</text></g>
<path class="cfx-wire" d="M417 225H455" marker-end="url(#cfx-en-11-arrow)"/>
<g class="cfx-node cfx-orange"><path d="M520 185L575 225L520 265L465 225Z"/><text class="cfx-small" x="520" y="231">Judge</text></g>
<path class="cfx-wire cfx-green cfx-wire-strong" d="M568 211L652 175" marker-end="url(#cfx-en-11-arrow)"/>
<text class="cfx-branch cfx-green" x="626" y="158" text-anchor="middle">Accept</text>
<g class="cfx-node cfx-grey"><rect x="660" y="144" width="176" height="54"/><text x="748" y="178">Answer</text></g>
<path class="cfx-wire cfx-orange cfx-wire-strong" d="M566 240L652 263" marker-end="url(#cfx-en-11-arrow)"/>
<text class="cfx-branch cfx-orange" x="604" y="290" text-anchor="middle">Escalate</text>
<g class="cfx-node cfx-grey"><rect x="660" y="238" width="176" height="58"/><text class="cfx-small" x="748" y="274">Stronger model</text></g>
<path class="cfx-wire" d="M836 267H880" marker-end="url(#cfx-en-11-arrow)"/>
<g class="cfx-node cfx-green"><rect x="888" y="238" width="150" height="58"/><text x="963" y="274">Answer</text></g>
<text class="cfx-repair-note cfx-green" x="748" y="319">Repair from a fresh start</text>
</svg>
</div>

## Three workflow orchestration patterns <a class="h2-doc" href="https://docs.github.com/en/copilot/concepts/models/copilot-fusion" target="_blank" rel="noopener noreferrer">📖 Docs</a>

<div class="cfx-slide cfx-workflows" data-source-slide="12">
<svg class="cfx-workflow-diagram" viewBox="0 0 1120 470" role="img" aria-labelledby="cfx-en-12-title cfx-en-12-desc">
<title id="cfx-en-12-title">Three workflow orchestration patterns</title>
<desc id="cfx-en-12-desc">Single routes a request through a model to an answer. Cascade judges a first pass, then accepts it or escalates to a stronger model. In critique, the author writes a draft, the critic describes flaws only without editing, and the author makes repairs.</desc>
<defs><marker id="cfx-en-12-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="10" markerHeight="10" orient="auto-start-reverse" markerUnits="userSpaceOnUse"><path d="M1 1L9 5L1 9Z" class="cfx-arrowhead"/></marker></defs>
<path class="cfx-lane-divider" d="M0 128H1120M0 334H1120"/>
<text class="cfx-lane-name cfx-green" x="0" y="44">Single</text>
<text class="cfx-lane-desc" x="0" y="80"><tspan x="0" dy="0">Most traffic</tspan></text>
<text class="cfx-lane-name cfx-orange" x="0" y="182">Cascade</text>
<text class="cfx-lane-desc" x="0" y="216"><tspan x="0" dy="0">Use when it</tspan><tspan x="0" dy="25">changes the outcome</tspan></text>
<g class="cfx-node cfx-green"><rect x="253" y="38" width="164" height="58"/><text x="335" y="74">Request</text></g>
<g class="cfx-node cfx-grey"><rect x="510" y="38" width="164" height="58"/><text x="592" y="74">Model</text></g>
<g class="cfx-node cfx-green"><rect x="766" y="38" width="164" height="58"/><text x="848" y="74">Answer</text></g>
<g class="cfx-wire" marker-end="url(#cfx-en-12-arrow)"><path d="M417 67H502"/><path d="M674 67H758"/></g>
<g class="cfx-node cfx-orange"><rect x="251" y="196" width="166" height="58"/><text x="334" y="232">First pass</text></g>
<path class="cfx-wire" d="M417 225H455" marker-end="url(#cfx-en-12-arrow)"/>
<g class="cfx-node cfx-orange"><path d="M520 185L575 225L520 265L465 225Z"/><text class="cfx-small" x="520" y="231">Judge</text></g>
<path class="cfx-wire cfx-green cfx-wire-strong" d="M568 211L652 175" marker-end="url(#cfx-en-12-arrow)"/>
<text class="cfx-branch cfx-green" x="626" y="158" text-anchor="middle">Accept</text>
<g class="cfx-node cfx-grey"><rect x="660" y="144" width="176" height="54"/><text x="748" y="178">Answer</text></g>
<path class="cfx-wire cfx-orange cfx-wire-strong" d="M566 240L652 263" marker-end="url(#cfx-en-12-arrow)"/>
<text class="cfx-branch cfx-orange" x="604" y="290" text-anchor="middle">Escalate</text>
<g class="cfx-node cfx-grey"><rect x="660" y="238" width="176" height="58"/><text class="cfx-small" x="748" y="274">Stronger model</text></g>
<path class="cfx-wire" d="M836 267H880" marker-end="url(#cfx-en-12-arrow)"/>
<g class="cfx-node cfx-green"><rect x="888" y="238" width="150" height="58"/><text x="963" y="274">Answer</text></g>
<text class="cfx-repair-note cfx-green" x="748" y="319">Repair from a fresh start</text>
<text class="cfx-lane-name cfx-purple" x="0" y="372">Critique</text>
<text class="cfx-lane-desc" x="0" y="406"><tspan x="0" dy="0">Different blind spots</tspan></text>
<g class="cfx-node cfx-purple"><rect x="253" y="350" width="164" height="68"/><text x="335" y="378">Author</text><text class="cfx-small" x="335" y="405">Writes a draft</text></g>
<g class="cfx-node cfx-orange"><rect x="452" y="350" width="198" height="68"/><text x="551" y="378">Critic</text><text class="cfx-small" x="551" y="405">Describes flaws only</text></g>
<g class="cfx-node cfx-grey"><rect x="686" y="350" width="164" height="68"/><text x="768" y="391">Answer</text></g>
<g class="cfx-wire" marker-end="url(#cfx-en-12-arrow)"><path d="M417 384H444"/><path d="M650 384H678"/></g>
<path class="cfx-wire cfx-purple cfx-return-wire" d="M548 436H346" marker-end="url(#cfx-en-12-arrow)"/>
<text class="cfx-repair-note cfx-purple" x="447" y="461">The author makes repairs</text>
<g class="cfx-no-edit"><rect x="892" y="340" width="222" height="88"/><text class="cfx-no-edit-head" x="1003" y="370">✕ Cannot edit</text><text class="cfx-small" x="1003" y="396"><tspan x="1003" dy="0">Critics never touch</tspan><tspan x="1003" dy="22">the draft</tspan></text></g>
</svg>
</div>
