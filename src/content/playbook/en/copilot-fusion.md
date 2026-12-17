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

## In a nutshell <a class="h2-doc" href="https://docs.github.com/en/copilot/concepts/models/copilot-fusion" target="_blank" rel="noopener noreferrer">📖 Docs</a>

<div class="hero-quote hero-quote-mona">
<p><strong>Copilot Fusion</strong> isn't a single model. It selects the right models for the task and combines them when needed.</p>
</div>

## How to choose the right model

<div class="cfx-slide cfx-selection" data-source-slide="2">
<div class="cfx-selection-grid" role="list" aria-label="Three model selection lenses">
<div class="cfx-selection-card" role="listitem"><p>Intuition or<br />Default Model</p></div>
<div class="cfx-selection-card" role="listitem"><p>Evaluation</p></div>
<div class="cfx-selection-card" role="listitem"><p>Model Provider Card</p></div>
</div>
</div>

## How to choose the right model

<div class="cfx-slide cfx-radars" data-source-slide="3">
<div class="cfx-radar-grid">
<svg class="cfx-radar-svg cfx-radar--claude" viewBox="0 0 560 500" role="img" aria-label="Claude Opus 5.5: Correctness 5 of 5, Narrative 5 of 5, Visual 3 of 5, Data-viz 5 of 5, Speed 3 of 5, Cost 3 of 5">
<title>Claude Opus 5.5 Model evaluation radar</title>
<desc>anthropic/claude-opus-5.5-20260921. Correctness: 5/5, Narrative: 5/5, Visual: 3/5, Data-viz: 5/5, Speed: 3/5, Cost: 3/5. Source: unicornds.org, data-viz benchmark 2026.</desc>
<rect class="cfx-radar-frame" x="1" y="1" width="558" height="498" rx="4"/>
<text class="cfx-radar-model" x="280" y="44" text-anchor="middle">Claude Opus 5.5</text>
<text class="cfx-radar-id" x="280" y="72" text-anchor="middle">anthropic/claude-opus-5.5-20260921</text>
<g transform="translate(0 -64)">
<g aria-hidden="true"><path class="cfx-radar-ring" d="M280.0,310.0 303.4,323.5 303.4,350.5 280.0,364.0 256.6,350.5 256.6,323.5Z"/>
<path class="cfx-radar-ring" d="M280.0,283.0 326.8,310.0 326.8,364.0 280.0,391.0 233.2,364.0 233.2,310.0Z"/>
<path class="cfx-radar-ring" d="M280.0,256.0 350.1,296.5 350.1,377.5 280.0,418.0 209.9,377.5 209.9,296.5Z"/>
<path class="cfx-radar-ring" d="M280.0,229.0 373.5,283.0 373.5,391.0 280.0,445.0 186.5,391.0 186.5,283.0Z"/>
<path class="cfx-radar-ring" d="M280.0,202.0 396.9,269.5 396.9,404.5 280.0,472.0 163.1,404.5 163.1,269.5Z"/><path class="cfx-radar-axis" d="M280,337L280.0,202.0"/>
<path class="cfx-radar-axis" d="M280,337L396.9,269.5"/>
<path class="cfx-radar-axis" d="M280,337L396.9,404.5"/>
<path class="cfx-radar-axis" d="M280,337L280.0,472.0"/>
<path class="cfx-radar-axis" d="M280,337L163.1,404.5"/>
<path class="cfx-radar-axis" d="M280,337L163.1,269.5"/><text class="cfx-radar-scale" x="289" y="314.0">1</text>
<text class="cfx-radar-scale" x="289" y="260.0">3</text>
<text class="cfx-radar-scale" x="289" y="206.0">5</text></g>
<polygon class="cfx-radar-data" points="280.0,202.0 396.9,269.5 350.1,377.5 280.0,472.0 209.9,377.5 209.9,296.5"/>
<g aria-hidden="true"><circle class="cfx-radar-point" cx="280.0" cy="202.0" r="5"/>
<circle class="cfx-radar-point" cx="396.9" cy="269.5" r="5"/>
<circle class="cfx-radar-point" cx="350.1" cy="377.5" r="5"/>
<circle class="cfx-radar-point" cx="280.0" cy="472.0" r="5"/>
<circle class="cfx-radar-point" cx="209.9" cy="377.5" r="5"/>
<circle class="cfx-radar-point" cx="209.9" cy="296.5" r="5"/></g>
<g><text class="cfx-radar-label" x="280" y="169" text-anchor="middle"><tspan x="280">Correctness</tspan><tspan class="cfx-radar-score" x="280" dy="18">5/5</tspan></text><text class="cfx-radar-label" x="422" y="266"><tspan x="422">Narrative</tspan><tspan class="cfx-radar-score" x="422" dy="18">5/5</tspan></text><text class="cfx-radar-label" x="422" y="435"><tspan x="422">Visual</tspan><tspan class="cfx-radar-score" x="422" dy="18">3/5</tspan></text><text class="cfx-radar-label" x="280" y="506" text-anchor="middle"><tspan x="280">Data-viz</tspan><tspan class="cfx-radar-score" x="280" dy="18">5/5</tspan></text><text class="cfx-radar-label" x="138" y="435" text-anchor="end"><tspan x="138">Speed</tspan><tspan class="cfx-radar-score" x="138" dy="18">3/5</tspan></text><text class="cfx-radar-label" x="138" y="266" text-anchor="end"><tspan x="138">Cost</tspan><tspan class="cfx-radar-score" x="138" dy="18">3/5</tspan></text></g>
</g>
<text class="cfx-radar-source" x="280" y="484" text-anchor="middle">unicornds.org · data-viz benchmark 2026</text>
</svg>
<svg class="cfx-radar-svg cfx-radar--gemini" viewBox="0 0 560 500" role="img" aria-label="Gemini 3.7 Flash: Correctness 4 of 5, Narrative 4 of 5, Visual 5 of 5, Data-viz 2 of 5, Speed 5 of 5, Cost 4 of 5">
<title>Gemini 3.7 Flash Model evaluation radar</title>
<desc>google/gemini-3.7-flash-20260813. Correctness: 4/5, Narrative: 4/5, Visual: 5/5, Data-viz: 2/5, Speed: 5/5, Cost: 4/5. Source: unicornds.org, data-viz benchmark 2026.</desc>
<rect class="cfx-radar-frame" x="1" y="1" width="558" height="498" rx="4"/>
<text class="cfx-radar-model" x="280" y="44" text-anchor="middle">Gemini 3.7 Flash</text>
<text class="cfx-radar-id" x="280" y="72" text-anchor="middle">google/gemini-3.7-flash-20260813</text>
<g transform="translate(0 -64)">
<g aria-hidden="true"><path class="cfx-radar-ring" d="M280.0,310.0 303.4,323.5 303.4,350.5 280.0,364.0 256.6,350.5 256.6,323.5Z"/>
<path class="cfx-radar-ring" d="M280.0,283.0 326.8,310.0 326.8,364.0 280.0,391.0 233.2,364.0 233.2,310.0Z"/>
<path class="cfx-radar-ring" d="M280.0,256.0 350.1,296.5 350.1,377.5 280.0,418.0 209.9,377.5 209.9,296.5Z"/>
<path class="cfx-radar-ring" d="M280.0,229.0 373.5,283.0 373.5,391.0 280.0,445.0 186.5,391.0 186.5,283.0Z"/>
<path class="cfx-radar-ring" d="M280.0,202.0 396.9,269.5 396.9,404.5 280.0,472.0 163.1,404.5 163.1,269.5Z"/><path class="cfx-radar-axis" d="M280,337L280.0,202.0"/>
<path class="cfx-radar-axis" d="M280,337L396.9,269.5"/>
<path class="cfx-radar-axis" d="M280,337L396.9,404.5"/>
<path class="cfx-radar-axis" d="M280,337L280.0,472.0"/>
<path class="cfx-radar-axis" d="M280,337L163.1,404.5"/>
<path class="cfx-radar-axis" d="M280,337L163.1,269.5"/><text class="cfx-radar-scale" x="289" y="314.0">1</text>
<text class="cfx-radar-scale" x="289" y="260.0">3</text>
<text class="cfx-radar-scale" x="289" y="206.0">5</text></g>
<polygon class="cfx-radar-data" points="280.0,229.0 373.5,283.0 396.9,404.5 280.0,391.0 163.1,404.5 186.5,283.0"/>
<g aria-hidden="true"><circle class="cfx-radar-point" cx="280.0" cy="229.0" r="5"/>
<circle class="cfx-radar-point" cx="373.5" cy="283.0" r="5"/>
<circle class="cfx-radar-point" cx="396.9" cy="404.5" r="5"/>
<circle class="cfx-radar-point" cx="280.0" cy="391.0" r="5"/>
<circle class="cfx-radar-point" cx="163.1" cy="404.5" r="5"/>
<circle class="cfx-radar-point" cx="186.5" cy="283.0" r="5"/></g>
<g><text class="cfx-radar-label" x="280" y="169" text-anchor="middle"><tspan x="280">Correctness</tspan><tspan class="cfx-radar-score" x="280" dy="18">4/5</tspan></text><text class="cfx-radar-label" x="422" y="266"><tspan x="422">Narrative</tspan><tspan class="cfx-radar-score" x="422" dy="18">4/5</tspan></text><text class="cfx-radar-label" x="422" y="435"><tspan x="422">Visual</tspan><tspan class="cfx-radar-score" x="422" dy="18">5/5</tspan></text><text class="cfx-radar-label" x="280" y="506" text-anchor="middle"><tspan x="280">Data-viz</tspan><tspan class="cfx-radar-score" x="280" dy="18">2/5</tspan></text><text class="cfx-radar-label" x="138" y="435" text-anchor="end"><tspan x="138">Speed</tspan><tspan class="cfx-radar-score" x="138" dy="18">5/5</tspan></text><text class="cfx-radar-label" x="138" y="266" text-anchor="end"><tspan x="138">Cost</tspan><tspan class="cfx-radar-score" x="138" dy="18">4/5</tspan></text></g>
</g>
<text class="cfx-radar-source" x="280" y="484" text-anchor="middle">unicornds.org · data-viz benchmark 2026</text>
</svg>
</div>
</div>

## Model releases by year <a class="h2-doc" href="https://aireleasetracker.com/" target="_blank" rel="noopener noreferrer">AI Release Tracker (2026-11-07) ↗</a>

<div class="cfx-slide cfx-releases" data-source-slide="4">
<svg class="cfx-release-chart" viewBox="0 0 1100 520" role="img" aria-label="Anthropic model releases by year: 2022 0, 2023 4, 2024 6, 2025 7, 2026 year to date 16">
<title>Model releases by year</title>
<desc>Anthropic model releases by year: 2022 0, 2023 4, 2024 6, 2025 7, 2026 year to date 16. Source: aireleasetracker.com, November 7, 2026</desc>
<text class="cfx-release-kicker" x="95" y="55">ANTHROPIC · RELEASES BY YEAR</text>
<text class="cfx-release-claim" x="1035" y="55" text-anchor="end">4× the 2023 release count</text>
<g><path class="cfx-release-gridline" d="M95 458H1035"/><text class="cfx-release-tick" x="75" y="463" text-anchor="end">0</text></g>
<g><path class="cfx-release-gridline" d="M95 383H1035"/><text class="cfx-release-tick" x="75" y="388" text-anchor="end">5</text></g>
<g><path class="cfx-release-gridline" d="M95 308H1035"/><text class="cfx-release-tick" x="75" y="313" text-anchor="end">10</text></g>
<g><path class="cfx-release-gridline" d="M95 233H1035"/><text class="cfx-release-tick" x="75" y="238" text-anchor="end">15</text></g>
<g><path class="cfx-release-gridline" d="M95 158H1035"/><text class="cfx-release-tick" x="75" y="163" text-anchor="end">20</text></g>
<path class="cfx-release-baseline" d="M95 458H1035"/>
<circle class="cfx-release-zero" cx="155" cy="458" r="5"/><rect class="cfx-release-bar" x="312" y="398" width="96" height="60" rx="4"/><rect class="cfx-release-bar" x="517" y="368" width="96" height="90" rx="4"/><rect class="cfx-release-bar" x="722" y="353" width="96" height="105" rx="4"/><rect class="cfx-release-bar cfx-release-bar--current" x="927" y="218" width="96" height="240" rx="4"/>
<text class="cfx-release-value" x="155" y="440" text-anchor="middle">0</text><text class="cfx-release-value" x="360" y="382" text-anchor="middle">4</text><text class="cfx-release-value" x="565" y="352" text-anchor="middle">6</text><text class="cfx-release-value" x="770" y="337" text-anchor="middle">7</text><text class="cfx-release-value" x="975" y="202" text-anchor="middle">16</text>
<text class="cfx-release-year" x="155" y="494" text-anchor="middle">2022</text><text class="cfx-release-year" x="360" y="494" text-anchor="middle">2023</text><text class="cfx-release-year" x="565" y="494" text-anchor="middle">2024</text><text class="cfx-release-year" x="770" y="494" text-anchor="middle">2025</text><text class="cfx-release-year" x="975" y="494" text-anchor="middle">2026 <tspan class="cfx-release-ytd">YTD</tspan></text>
</svg>
</div>

## <span class="fusion-title">Copilot Fusion</span> <span class="fusion-links"><a class="h2-doc" href="https://docs.github.com/en/copilot/concepts/models/copilot-fusion" target="_blank" rel="noopener noreferrer">📖 Docs</a><a class="h2-doc" href="https://blog.github.com/ai-and-ml/copilot-fusion-1-among-coding-agents-at-one-third-the-cost/#the-independent-numbers" target="_blank" rel="noopener noreferrer">Dec 7 report ↗</a><a class="h2-doc" href="https://www.tbench.ai/" target="_blank" rel="noopener noreferrer">Terminal-Bench ↗</a><a class="h2-doc" href="https://blog.github.com/changelog/2026-12-11-gpt-6-3-astra-in-github-copilot/" target="_blank" rel="noopener noreferrer">GPT-6.3 Astra ↗</a><a class="h2-doc" href="https://benchmarks.github.com/?utm_source=benchmark-changelog-benchmark-site-2&amp;utm_medium=changelog&amp;utm_campaign=ignite-nov-2026" target="_blank" rel="noopener noreferrer">GitHub Benchmarks ↗</a></span>

<div class="fusion-slide fusion-overview">
<div class="fusion-value-grid">
<div class="fusion-features">
<div class="fusion-feature"><span>01</span><div><strong>Just choose the effort level</strong><p>Fusion picks models to reduce cost, rework and manual switching.</p></div></div>
<div class="fusion-feature"><span>02</span><div><strong>A plan for every request</strong><p>Scores <b>reasoning, coding, debugging and tool use</b> to pick a workflow, models and reasoning effort.</p></div></div>
<div class="fusion-feature"><span>03</span><div><strong>Better, faster, cheaper</strong><p>Fusion Max led both benchmarks shown here in December 2026.</p></div></div>
</div>
<div class="fusion-metrics" aria-label="Benchmark results">
<div class="fusion-metric"><strong>#1 <small>of 17 agents</small></strong><span>Coding Agent Index v2.1</span><span class="fusion-micro">Fusion Max: 60 (Artificial Analysis, Dec 4, 2026).</span></div>
<div class="fusion-metric"><strong>#1</strong><span>Terminal-Bench 4.1</span><span class="fusion-micro">71.2%, +5.4 pts vs Opus 5.5 Max (Dec 4, 2026).</span></div>
<div class="fusion-metric"><strong>55%</strong><span>Less time per task (v2.1)</span><span class="fusion-micro">30 vs 66 min (Claude Code + Opus 5.5 Max).</span></div>
<div class="fusion-metric"><strong>67%</strong><span>Lower API cost per task (v2.1)</span><span class="fusion-micro">$4.13 vs $12.61 (Claude Code + Opus 5.5 Max).</span></div>
</div>
</div>
<p class="fusion-availability"><strong>GA surfaces:</strong> VS Code / Visual Studio / Copilot CLI / Copilot App / Cloud Agent / Copilot in the Cloud / GitHub Mobile / JetBrains IDEs</p>
</div>

## From selection to orchestration <a class="h2-doc" href="https://docs.github.com/en/copilot/concepts/models/copilot-fusion" target="_blank" rel="noopener noreferrer">📖 Docs</a>

<div class="cfx-slide cfx-evolution" data-source-slide="7" lang="en" aria-label="From Selection to Orchestration">
<svg class="cfx-evolution__svg" viewBox="0 105 1000 355" role="img" aria-label="Timeline from model availability to task fitness, multi-model orchestration, and workflow selection">
<defs><marker id="cfx-evolution-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto" markerUnits="userSpaceOnUse"><path class="cfx-evo-arrowhead" d="M1 1L9 5L1 9Z"/></marker></defs>
<text class="cfx-date" x="48" y="146">Jan 2026</text>
<text class="cfx-stage" x="48" y="178">Auto V1</text>
<g aria-hidden="true"><rect class="cfx-board" x="48" y="241" width="165" height="102" rx="7"/>
<circle class="cfx-dot" cx="70" cy="292" r="6"/>
<path class="cfx-evo-wire" d="M80 292H105" marker-end="url(#cfx-evolution-arrow)"/>
<rect class="cfx-model-off" x="114" y="255" width="75" height="17" rx="3"/>
<rect class="cfx-model-on" x="114" y="283" width="75" height="17" rx="3"/>
<rect class="cfx-model-off" x="114" y="311" width="75" height="17" rx="3"/>
<text class="cfx-check" x="125" y="297">✓</text></g>
<text class="cfx-caption" x="48" y="404">Availability</text>
<text class="cfx-date" x="272" y="146">May 2026</text>
<text class="cfx-stage" x="272" y="178">Auto V2 / HyDRA</text>
<g aria-hidden="true"><rect class="cfx-board" x="272" y="241" width="165" height="102" rx="7"/>
<circle class="cfx-dot" cx="288" cy="292" r="5"/>
<path class="cfx-evo-wire" d="M296 292H303" marker-end="url(#cfx-evolution-arrow)"/>
<polygon class="cfx-diamond" points="316,275 333,292 316,309 299,292"/>
<path class="cfx-evo-wire" d="M333 292H343"/>
<rect class="cfx-evo-track" x="347" y="269" width="32" height="5" rx="2"/>
<rect class="cfx-evo-score" x="347" y="269" width="27" height="5" rx="2"/>
<rect class="cfx-evo-track" x="347" y="281" width="32" height="5" rx="2"/>
<rect class="cfx-evo-score" x="347" y="281" width="20" height="5" rx="2"/>
<rect class="cfx-evo-track" x="347" y="293" width="32" height="5" rx="2"/>
<rect class="cfx-evo-score" x="347" y="293" width="10" height="5" rx="2"/>
<path class="cfx-evo-wire" d="M380 284H391" marker-end="url(#cfx-evolution-arrow)"/>
<rect class="cfx-model-on" x="396" y="278" width="27" height="22" rx="3"/></g>
<text class="cfx-caption" x="272" y="404">Task fitness</text>
<polygon class="cfx-chevron" points="236,278 253,292 236,306"></polygon>
<polygon class="cfx-chevron" points="478,276 495,290 478,304"></polygon>
<polygon class="cfx-chevron" points="722,268 739,282 722,296"></polygon>
<text class="cfx-date" x="527" y="146">Aug 2026</text>
<text class="cfx-stage" x="527" y="178">HydraFusion</text>
<g aria-hidden="true"><rect class="cfx-board" x="527" y="241" width="165" height="102" rx="7"/>
<polygon class="cfx-diamond" points="553,280 565,292 553,304 541,292"/>
<path class="cfx-evo-wire" d="M565 292H577M577 266V306"/>
<path class="cfx-evo-wire" d="M577 266H590" marker-end="url(#cfx-evolution-arrow)"/>
<path class="cfx-evo-wire" d="M577 286H590" marker-end="url(#cfx-evolution-arrow)"/>
<path class="cfx-evo-wire" d="M577 306H590" marker-end="url(#cfx-evolution-arrow)"/>
<rect class="cfx-model-on" x="594" y="258" width="23" height="16" rx="3"/>
<rect class="cfx-model-on" x="594" y="278" width="23" height="16" rx="3"/>
<rect class="cfx-model-on" x="594" y="298" width="23" height="16" rx="3"/>
<path class="cfx-evo-wire" d="M617 266H632M617 286H632M617 306H632M632 266V306M632 286H645" marker-end="url(#cfx-evolution-arrow)"/>
<rect class="cfx-model-off-green" x="650" y="277" width="25" height="18" rx="3"/>
<circle class="cfx-dot" cx="662.5" cy="286" r="3"/></g>
<text class="cfx-caption cfx-caption--narrow" x="527" y="404">
<tspan x="527" dy="0">Task fitness and</tspan>
<tspan x="527" dy="24">workflows</tspan>
</text>
<text class="cfx-date" x="772" y="145">Oct 2026</text>
<text class="cfx-stage" x="772" y="177">Copilot Fusion</text>
<g aria-hidden="true"><rect class="cfx-board" x="772" y="241" width="165" height="102" rx="7"/>
<circle class="cfx-dot" cx="786" cy="292" r="5"/>
<path class="cfx-evo-wire" d="M793 292H800" marker-end="url(#cfx-evolution-arrow)"/>
<polygon class="cfx-diamond" points="811,279 824,292 811,305 798,292"/>
<circle class="cfx-dot-green" cx="811" cy="292" r="4"/>
<path class="cfx-evo-wire" d="M824 292H832M832 266V306"/>
<path class="cfx-evo-wire" d="M832 266H844" marker-end="url(#cfx-evolution-arrow)"/>
<path class="cfx-evo-wire" d="M832 286H844" marker-end="url(#cfx-evolution-arrow)"/>
<path class="cfx-evo-wire" d="M832 306H844" marker-end="url(#cfx-evolution-arrow)"/>
<rect class="cfx-model-off-green" x="848" y="258" width="29" height="16" rx="3"/>
<rect class="cfx-model-on" x="848" y="278" width="29" height="16" rx="3"/>
<rect class="cfx-model-off-green" x="848" y="298" width="29" height="16" rx="3"/>
<path class="cfx-evo-wire" d="M877 286H896" marker-end="url(#cfx-evolution-arrow)"/>
<rect class="cfx-model-off-green" x="901" y="277" width="24" height="18" rx="3"/>
<circle class="cfx-dot" cx="913" cy="286" r="3"/></g>
<text class="cfx-caption" x="769" y="404">Fine-tuning</text>
</svg>
</div>

## Task fitness

<div class="cfx-slide cfx-task" data-source-slide="8">
<svg class="cfx-task__svg" viewBox="0 0 1671 584" role="img" aria-label="HYDRA scores a coding prompt across four dimensions and selects gpt-5.4-mini based on cost">
<title>HYDRA task fitness and cost-aware model selection</title>
<desc>A coding prompt receives scores of reasoning 0.08, code generation 0.72, debugging 0.05, and tool use 0.03. Cost-aware selection chooses gpt-5.4-mini.</desc>
<defs><marker id="cfx-hydra-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto"><path d="M0 0L10 5L0 10Z"/></marker></defs>
<rect class="cfx-hydra-bg" x="0" y="0" width="1671" height="584"/>
<rect class="cfx-hydra-card cfx-hydra-prompt" x="42" y="73" width="268" height="432" rx="4"/>
<text class="cfx-hydra-title" x="176" y="129" text-anchor="middle">User Prompt</text>
<text class="cfx-hydra-quote" x="176" y="214" text-anchor="middle"><tspan x="176">“Write a python</tspan><tspan x="176" dy="31">script to implement</tspan><tspan x="176" dy="31">fibonacci series”</tspan></text>
<path class="cfx-hydra-arrow" d="M328 289H364" marker-end="url(#cfx-hydra-arrow)"/>
<text class="cfx-hydra-heading" x="570" y="64" text-anchor="middle">HYDRA Scores</text>
<g class="cfx-hydra-score cfx-score--reasoning"><rect class="cfx-hydra-card" x="384" y="83" width="372" height="84" rx="4"/>
<g class="cfx-hydra-icon" transform="translate(405 108)"><path d="M13 1C6 1 2 6 2 12c0 5 3 8 7 9v5h9v-5c4-2 7-6 7-10C25 5 20 1 13 1Z"/><path d="M8 9c2-3 5-3 7 0m-7 6c2-3 5-3 8 0m1-8c2 2 2 5 0 7"/></g>
<text class="cfx-hydra-label" x="444" y="128">Reasoning</text><text class="cfx-hydra-value" x="735" y="132" text-anchor="end">0.08</text>
<rect class="cfx-hydra-track" x="405" y="147" width="330" height="7"/><rect class="cfx-hydra-bar" x="405" y="147" width="26" height="7"/></g>
<g class="cfx-hydra-score cfx-score--code"><rect class="cfx-hydra-card" x="384" y="183" width="372" height="84" rx="4"/>
<g class="cfx-hydra-icon" transform="translate(405 208)"><rect x="1" y="1" width="25" height="17" rx="1"/><path d="M7 23h13M13.5 18v5"/></g>
<text class="cfx-hydra-label" x="444" y="228">Code Gen</text><text class="cfx-hydra-value" x="735" y="232" text-anchor="end">0.72</text>
<rect class="cfx-hydra-track" x="405" y="247" width="330" height="7"/><rect class="cfx-hydra-bar" x="405" y="247" width="238" height="7"/></g>
<g class="cfx-hydra-score cfx-score--debug"><rect class="cfx-hydra-card" x="384" y="283" width="372" height="84" rx="4"/>
<g class="cfx-hydra-icon" transform="translate(405 308)"><circle cx="11" cy="10" r="8"/><path d="m17 16 8 8"/></g>
<text class="cfx-hydra-label" x="444" y="328">Debugging</text><text class="cfx-hydra-value" x="735" y="332" text-anchor="end">0.05</text>
<rect class="cfx-hydra-track" x="405" y="347" width="330" height="7"/><rect class="cfx-hydra-bar" x="405" y="347" width="17" height="7"/></g>
<g class="cfx-hydra-score cfx-score--tools"><rect class="cfx-hydra-card" x="384" y="383" width="372" height="84" rx="4"/>
<g class="cfx-hydra-icon" transform="translate(405 407)"><path d="M18 2a8 8 0 0 0-9 10L1 20l5 5 8-8a8 8 0 0 0 10-9l-5 5-5-1-1-5Z"/></g>
<text class="cfx-hydra-label" x="444" y="428">Tool Use</text><text class="cfx-hydra-value" x="735" y="432" text-anchor="end">0.03</text>
<rect class="cfx-hydra-track" x="405" y="447" width="330" height="7"/><rect class="cfx-hydra-bar" x="405" y="447" width="10" height="7"/></g>
<path class="cfx-hydra-arrow" d="M775 289H815" marker-end="url(#cfx-hydra-arrow)"/>
<rect class="cfx-hydra-card cfx-hydra-selection" x="833" y="73" width="372" height="432" rx="4"/>
<text class="cfx-hydra-title" x="1019" y="129" text-anchor="middle"><tspan x="1019">Cost-Aware</tspan><tspan x="1019" dy="34">Selection</tspan></text>
<g class="cfx-hydra-models">
<circle class="cfx-hydra-radio" cx="886" cy="227" r="8"/><text x="913" y="235">gpt-5.4</text>
<circle class="cfx-hydra-radio" cx="886" cy="274" r="8"/><text x="913" y="282">gpt-5.3-codex</text>
<circle class="cfx-hydra-selected-radio" cx="886" cy="321" r="8"/><text class="cfx-hydra-selected" x="913" y="329">gpt-5.4-mini</text>
<circle class="cfx-hydra-radio" cx="886" cy="368" r="8"/><text x="913" y="376">claude-sonnet-4.6</text>
<circle class="cfx-hydra-radio" cx="886" cy="415" r="8"/><text x="913" y="423">claude-haiku-4.5</text>
</g>
<path class="cfx-hydra-arrow" d="M1223 289H1303" marker-end="url(#cfx-hydra-arrow)"/>
<rect class="cfx-hydra-card cfx-hydra-result" x="1321" y="143" width="306" height="292" rx="4"/>
<text class="cfx-hydra-pick" x="1474" y="211" text-anchor="middle">gpt-5.4-mini</text>
<g class="cfx-hydra-checks" text-anchor="middle"><text x="1474" y="278">✓ Fast</text><text x="1474" y="316">✓ Cheap</text><text x="1474" y="354">✓ Sufficient for task</text></g>
</svg>
</div>

## Three workflow orchestration patterns <a class="h2-doc" href="https://docs.github.com/en/copilot/concepts/models/copilot-fusion" target="_blank" rel="noopener noreferrer">📖 Docs</a>

<div class="cfx-slide cfx-workflows" data-source-slide="12">
<svg class="cfx-workflow-diagram" viewBox="0 0 1120 500" role="img" aria-labelledby="cfx-en-12-title cfx-en-12-desc">
<title id="cfx-en-12-title">Three workflow orchestration patterns</title>
<desc id="cfx-en-12-desc">Every workflow starts with a request and model routing. Single selects one model to solve the task. Cascade selects models, judges an efficient model's first pass, then accepts it or escalates to a stronger model. In critique, the selected main model drafts an answer. Several independent models review it without editing. Their feedback returns to the original main model, which reads it and writes the revised answer.</desc>
<defs><marker id="cfx-en-12-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="10" markerHeight="10" orient="auto-start-reverse" markerUnits="userSpaceOnUse"><path d="M1 1L9 5L1 9Z" class="cfx-arrowhead"/></marker></defs>
<path class="cfx-lane-divider" d="M0 112H1120M0 302H1120"/>
<text class="cfx-lane-name cfx-green" x="0" y="44">Single</text>
<text class="cfx-lane-desc" x="0" y="80"><tspan x="0" dy="0">Most traffic</tspan></text>
<g class="cfx-node cfx-grey"><rect x="180" y="28" width="112" height="64"/><text x="236" y="67">Request</text></g>
<g class="cfx-node cfx-purple"><rect x="320" y="28" width="130" height="64"/><text x="385" y="54">Route</text><text class="cfx-small" x="385" y="79">Pick model</text></g>
<g class="cfx-node cfx-grey"><rect x="480" y="28" width="170" height="64"/><text x="565" y="54">Solve task</text><text class="cfx-small" x="565" y="79">One model</text></g>
<g class="cfx-node cfx-green"><rect x="890" y="28" width="210" height="64"/><text x="995" y="67">Answer</text></g>
<g class="cfx-wire" marker-end="url(#cfx-en-12-arrow)"><path d="M292 60H312"/><path d="M450 60H472"/><path d="M650 60H882"/></g>
<text class="cfx-lane-name cfx-orange" x="0" y="180">Cascade</text>
<text class="cfx-lane-desc" x="0" y="214"><tspan x="0" dy="0">Check, then</tspan><tspan x="0" dy="25">escalate if needed</tspan></text>
<g class="cfx-node cfx-grey"><rect x="180" y="178" width="112" height="64"/><text x="236" y="217">Request</text></g>
<g class="cfx-node cfx-purple"><rect x="320" y="178" width="130" height="64"/><text x="385" y="204">Route</text><text class="cfx-small" x="385" y="229">Pick models</text></g>
<g class="cfx-node cfx-orange"><rect x="480" y="178" width="170" height="64"/><text x="565" y="204">First pass</text><text class="cfx-small" x="565" y="229">Efficient model</text></g>
<g class="cfx-node cfx-orange"><path d="M730 170L790 210L730 250L670 210Z"/><text class="cfx-small" x="730" y="216">Judge</text></g>
<g class="cfx-wire" marker-end="url(#cfx-en-12-arrow)"><path d="M292 210H312"/><path d="M450 210H472"/><path d="M650 210H662"/></g>
<path class="cfx-wire cfx-green cfx-wire-strong" d="M775 200L882 153" marker-end="url(#cfx-en-12-arrow)"/>
<text class="cfx-branch cfx-green" x="828" y="157" text-anchor="middle">Accept</text>
<g class="cfx-node cfx-green"><rect x="890" y="128" width="210" height="52"/><text x="995" y="161">Answer</text></g>
<path class="cfx-wire cfx-orange cfx-wire-strong" d="M730 250V266H882" marker-end="url(#cfx-en-12-arrow)"/>
<text class="cfx-branch cfx-orange" x="803" y="290" text-anchor="middle">Escalate</text>
<g class="cfx-node cfx-grey"><rect x="890" y="204" width="210" height="84"/><text class="cfx-small" x="995" y="231">Stronger model</text><text x="995" y="271">Revised answer</text></g>
<text class="cfx-lane-name cfx-purple" x="0" y="382">Critique</text>
<text class="cfx-lane-desc" x="0" y="416"><tspan x="0" dy="0">Different</tspan><tspan x="0" dy="25">blind spots</tspan></text>
<g class="cfx-node cfx-grey"><rect x="180" y="374" width="112" height="72"/><text x="236" y="418">Request</text></g>
<g class="cfx-node cfx-purple"><rect x="320" y="374" width="130" height="72"/><text x="385" y="402">Route</text><text class="cfx-small" x="385" y="429">Pick models</text></g>
<g class="cfx-node cfx-purple"><rect x="480" y="374" width="170" height="72"/><text x="565" y="402">Draft</text><text class="cfx-small" x="565" y="429">Main model</text></g>
<g class="cfx-node cfx-orange"><rect x="690" y="374" width="190" height="72"/><text x="785" y="402">Review</text><text class="cfx-small" x="785" y="429">Several models</text></g>
<g class="cfx-wire" marker-end="url(#cfx-en-12-arrow)"><path d="M292 410H312"/><path d="M450 410H472"/><path d="M650 410H682"/></g>
<path class="cfx-wire cfx-orange cfx-return-wire" d="M785 446V468H565V454" marker-end="url(#cfx-en-12-arrow)"/>
<text class="cfx-repair-note cfx-orange" x="675" y="494">Feedback only, no edits</text>
<path class="cfx-wire cfx-purple cfx-wire-strong" d="M565 374V338H995V366" marker-end="url(#cfx-en-12-arrow)"/>
<text class="cfx-branch cfx-purple" x="785" y="330" text-anchor="middle">Reads feedback, then revises</text>
<g class="cfx-node cfx-purple"><rect x="910" y="374" width="190" height="72"/><text x="1005" y="402">Revised answer</text><text class="cfx-small" x="1005" y="429">Same main model</text></g>
</svg>
</div>

## Copilot Fusion options <a class="h2-doc" href="https://docs.github.com/en/copilot/concepts/models/copilot-fusion" target="_blank" rel="noopener noreferrer">📖 Docs</a>

<table class="cfx-options" aria-label="Available workflows by effort level">
<thead>
<tr><th scope="col">Effort level</th><th scope="col">Single</th><th scope="col">Cascade</th><th scope="col">Critique</th></tr>
</thead>
<tbody>
<tr>
<th scope="row">Standard</th>
<td><span class="cfx-option-check" role="img" aria-label="Available">✓</span></td>
<td><span class="sr-only">Not available</span></td>
<td><span class="sr-only">Not available</span></td>
</tr>
<tr>
<th scope="row">High</th>
<td><span class="cfx-option-check" role="img" aria-label="Available">✓</span></td>
<td><span class="cfx-option-check" role="img" aria-label="Available">✓</span></td>
<td><span class="cfx-option-check" role="img" aria-label="Available">✓</span></td>
</tr>
<tr>
<th scope="row">Max</th>
<td><span class="cfx-option-check" role="img" aria-label="Available">✓</span></td>
<td><span class="cfx-option-check" role="img" aria-label="Available">✓</span></td>
<td><span class="cfx-option-check" role="img" aria-label="Available">✓</span></td>
</tr>
</tbody>
</table>

## Copilot Fusion in action

<div class="cfx-slide cfx-demo">
<iframe src="/theomonfort/media/copilot-fusion.html?embed=1" title="Copilot Fusion interactive demo: Single, Cascade, and Critique" sandbox="allow-scripts" allow="fullscreen *" allowfullscreen loading="lazy"></iframe>
<a class="retro-link cfx-demo-link" href="/theomonfort/media/copilot-fusion.html" target="_blank" rel="noopener noreferrer">Open demo ↗</a>
</div>

## Now’s a great time to try Copilot Fusion <a class="h2-doc" href="https://docs.github.com/en/copilot/concepts/models/copilot-fusion" target="_blank" rel="noopener noreferrer">📖 Docs</a>

<div class="cfx-promo">
<div class="cfx-promo-ticket">
<div class="cfx-promo-stamp">
<span class="cfx-promo-label">LIMITED-TIME SALE</span>
<strong class="cfx-promo-rate">30% <span>OFF</span></strong>
</div>
<div class="cfx-promo-copy">
<p><strong>Through December 31, 2026</strong></p>
<p>Applies to Fusion model costs on paid plans.</p>
</div>
</div>
<div class="cfx-promo-harness">
<a class="retro-link" href="https://github.com/theomonfort/harness-map#what-it-does" target="_blank" rel="noopener noreferrer">Harness Map Canvas ↗</a>
<p>In your Copilot app session, open the Copilot Fusion tab in Harness Map to see which execution pattern Fusion used (Single, Cascade, or Critique) when the runtime reports it.</p>
</div>
</div>
