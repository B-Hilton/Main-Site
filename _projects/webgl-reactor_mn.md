---
layout: page
title: "Promptly: Вэб сургалтын цөмийн реакторын симуляци"
description: "2D WebGL цөмийн реакторын симуляци."
img: assets/img/no_image.png
importance: 5
category: STEM
permalink: /mn/projects/webgl-reactor/
lang: mn
translation_url: /projects/webgl-reactor/
---


<p id="webgl-reactor-engine-status" role="status" aria-live="polite"></p>

<div style="display: grid; grid-template-columns: minmax(0, 2fr) minmax(220px, 1fr); align-items: start; gap: 1.25rem;">
  <canvas
    id="webgl-reactor-canvas"
    data-neutron-xs-grid="{{ '/assets/data/neutron_total_xs_linearized.csv' | relative_url }}"
    width="600"
    height="600"
    role="img"
    aria-label="Material drawing and heat simulation grid for a 10 meter square plate."
    style="display: block; width: 100%; max-width: 600px; height: auto; aspect-ratio: 1; border: 1px solid #64748b; box-sizing: border-box; touch-action: none;"
  ></canvas>

  <div id="webgl-reactor-side-controls" style="display: flex; flex-direction: column; gap: 1rem; min-width: 0;">
    <aside id="webgl-reactor-drawing-controls" style="min-width: 0;">
      <p id="webgl-reactor-grid-info" style="margin-top: 0.75rem;">
        200 × 200 cells · 50.000 mm per cell
      </p>

      <label for="webgl-reactor-material"><strong>Material</strong></label>
      <select id="webgl-reactor-material" style="display: block; width: 100%; margin: 0.4rem 0 0.75rem;">
        <option value="0">Vacuum (eraser)</option>
        <option value="1" selected>Concrete (~1.4 W/m·K)</option>
        <option value="2">Steel (~54 W/m·K)</option>
        <option value="3">Water (~0.61 W/m·K)</option>
        <option value="4">Air (~0.026 W/m·K)</option>
        <option value="5">Pure U235</option>
        <option value="6">Cadmium-113</option>
        <option value="7">Lead-208</option>
        <option value="8">Plutonium-239</option>
        <option value="9">Sodium-23 (dynamic)</option>
        <option value="10">9Be</option>
        <option value="11">Zircaloy</option>
        <option value="12">Graphite</option>
        <option value="13">LEU (5% U-235)</option>
        <option value="14">HALEU (19.75% U-235)</option>
      </select>

      <label for="webgl-reactor-control-rod-mode"><strong>Control Rod Drawing</strong></label>
      <select id="webgl-reactor-control-rod-mode" style="display: block; width: 100%; margin: 0.4rem 0 0.75rem;">
        <option value="none">None (draw base material)</option>
        <optgroup label="Movable rod masks">
          <option value="moves-vertical">Vertical</option>
          <option value="moves-horizontal">Horizontal</option>
        </optgroup>
        <optgroup label="Pre-made fuel rods (40 × 1)">
          <option value="fuel-vertical">Vertical fuel rod</option>
          <option value="fuel-horizontal">Horizontal fuel rod</option>
        </optgroup>
        <optgroup label="Control drums">
          <option value="drum-4x4">4×4 control drum</option>
          <option value="drum-6x6">6×6 control drum</option>
          <option value="drum-8x8">8×8 control drum</option>
        </optgroup>
      </select>

      <label for="webgl-reactor-example-design"><strong>Example Design</strong></label>
      <select id="webgl-reactor-example-design" style="display: block; width: 100%; margin: 0.4rem 0 0.75rem;">
        <option value="">Choose an example…</option>
        <option value="{{ '/examples/rbmk_200x200.txt' | relative_url }}">RBMK</option>
        <option value="{{ '/examples/ap1000_200x200.txt' | relative_url }}">AP1000</option>
        <option value="{{ '/examples/chicago_pile_1_200x200.txt' | relative_url }}">Chicago Pile-1</option>
        <option value="{{ '/examples/uss_nautilus_200x200.txt' | relative_url }}">USS Nautilus</option>
        <option value="{{ '/examples/pluto_tory_200x200.txt' | relative_url }}">Pluto Tory</option>
        <option value="{{ '/examples/nerva_200x200.txt' | relative_url }}">NERVA</option>
        <option value="{{ '/examples/blank_vacuum_200x200.txt' | relative_url }}">Blank grid: Vacuum</option>
        <option value="{{ '/examples/blank_concrete_200x200.txt' | relative_url }}">Blank grid: Concrete</option>
        <option value="{{ '/examples/blank_water_200x200.txt' | relative_url }}">Blank grid: Water</option>
      </select>

      <label for="webgl-reactor-brush"><strong>Brush Size: <output id="webgl-reactor-brush-value">1 × 1</output></strong></label>
      <input
        id="webgl-reactor-brush"
        type="range"
        min="1"
        max="50"
        step="1"
        value="1"
        style="display: block; width: 100%; margin: 0.4rem 0 0.75rem;"
      >
      <button type="button" id="webgl-reactor-export-grid">Export TXT</button>
      <label for="webgl-reactor-import-grid" style="display: block; margin-top: 0.5rem;"><strong>Upload TXT</strong></label>
      <input
        id="webgl-reactor-import-grid"
        type="file"
        accept=".txt,text/plain"
        aria-describedby="webgl-reactor-grid-file-status"
        style="display: block; width: 100%; margin: 0.35rem 0 0.5rem;"
      >
      <p style="margin-top: 0.35rem;">TXT файлд үндсэн тор, дараа нь босоо ба хэвтээ дараалалтай хоёр 200 × 200 маск, мөн бөмбөр бүрийн control_drum{size,rotation,material1,material2,x,y} болон урьдчилан бэлдсэн саваа бүрийн control_rod{orientation,id,material,x,y} мөрийг хадгална.</p>
      <p id="webgl-reactor-grid-file-status" role="status" aria-live="polite"></p>
      <button type="button" id="webgl-reactor-simulate">Simulate</button>
    </aside>

    <aside id="webgl-reactor-simulation-controls" style="min-width: 0;" hidden>
      <label for="webgl-reactor-view"><strong>View: <output id="webgl-reactor-view-value">Thermal</output></strong></label>
      <input
        id="webgl-reactor-view"
        type="range"
        min="1"
        max="2"
        step="1"
        value="2"
        aria-valuetext="Thermal"
        style="display: block; width: 100%; margin: 0.4rem 0 0.75rem;"
      >
      <div id="webgl-reactor-material-view-options" hidden style="margin: 0.25rem 0 0.75rem;">
        <label style="display: block;"><input id="webgl-reactor-show-fission-events" type="checkbox" checked> Material View</label>
        <label style="display: block;"><input id="webgl-reactor-show-neutron-locations" type="checkbox"> Neutron Locations</label>
      </div>
      <label for="webgl-reactor-neutron-rate"><strong>Neutrons/sec</strong></label>
      <input
        id="webgl-reactor-neutron-rate"
        type="number"
        min="0"
        max="1000"
        step="1"
        value="0"
        inputmode="numeric"
        style="display: block; width: 100%; margin: 0.4rem 0 0.65rem;"
      >
      <p id="webgl-reactor-neutron-info">Neutrons: 0 / 4096</p>
      <label for="webgl-reactor-cross-section-multiplier"><strong>Universal Cross-Section Multiplier</strong></label>
      <input
        id="webgl-reactor-cross-section-multiplier"
        type="number"
        min="0"
        step="any"
        value="0.04"
        inputmode="decimal"
        style="display: block; width: 100%; margin: 0.4rem 0 0.65rem;"
      >
      <p id="webgl-reactor-boundary-deleted-average" role="status" aria-live="polite">Escaped Neutrons (8-step avg): 0.00 / physics step</p>
      <button type="button" id="webgl-reactor-toggle" aria-pressed="true">Pause</button>
      <p id="webgl-reactor-status" role="status" aria-live="polite">Playing · 0.00 s</p>
      <p id="webgl-reactor-average" role="status" aria-live="polite">Average temperature: —</p>
      <button type="button" id="webgl-reactor-reset">Reset</button>
      <button type="button" id="webgl-reactor-edit" style="display: block; margin-top: 0.5rem;">Back to Drawing</button>
    </aside>

    <aside id="webgl-reactor-flow-controls" style="min-width: 0;">
      <label for="webgl-reactor-flow-speed"><strong>Coolant Flow Speed: <output id="webgl-reactor-flow-speed-value">0.0 m/s</output></strong></label>
      <input id="webgl-reactor-flow-speed" type="range" min="0" max="4" step="0.1" value="0" style="display: block; width: 100%; margin: 0.4rem 0 0.75rem;">
      <label for="webgl-reactor-heat-transport"><strong>Universal Heat Transport Multiplier</strong></label>
      <input
        id="webgl-reactor-heat-transport"
        type="number"
        min="0"
        max="100"
        step="0.1"
        value="1"
        inputmode="decimal"
        style="display: block; width: 100%; margin: 0.4rem 0 0.75rem;"
      >
      <label for="webgl-reactor-steps-per-frame"><strong>Steps/Frame: <output id="webgl-reactor-steps-per-frame-value">6</output></strong></label>
      <input id="webgl-reactor-steps-per-frame" type="range" min="0" max="100" step="1" value="6" style="display: block; width: 100%; margin: 0.4rem 0 0.5rem;">
      <p style="margin-top: 0.25rem;"><strong>Actual Steps/Frame: <output id="webgl-reactor-actual-steps-per-frame">0</output></strong></p>
      <p id="webgl-reactor-thermal-output">Thermal power output (40% efficient): 0.00 W</p>
    </aside>
  </div>
</div>


<script src="{{ '/assets/js/webgl-reactor.js' | relative_url | bust_file_cache }}" defer></script>


