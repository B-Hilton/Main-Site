---
layout: page
title: Converters
description: Interactive converters that I find useful
importance: 1
category: other
permalink: /projects/converters/
translation_url: /mn/projects/converters/
---

Enter a value in any field to linearly interpolate the complete row from the air-property table. Changing units converts every displayed value.

<section id="air-property-converter"
  data-metric-url="{{ '/assets/data/ideal_air_tables_MetricUnits.csv' | relative_url }}"
  data-english-url="{{ '/assets/data/ideal_air_tables_EnglishUnits.csv' | relative_url }}">
  <div style="display: flex; justify-content: space-between; align-items: center; gap: 1rem; flex-wrap: wrap; margin: 1.25rem 0;">
    <h2 style="margin: 0;">Ideal-gas properties of air</h2>
    <label for="air-english-units" style="display: flex; align-items: center; gap: 0.5rem; margin: 0;">
      <input id="air-english-units" type="checkbox">
      English units
    </label>
  </div>

  <div class="row g-3">
    <div class="col-12 col-sm-6">
      <label class="form-label" for="air-T">Temperature <span data-unit-for="T">K</span></label>
      <input class="form-control" id="air-T" type="number" step="any" value="400">
    </div>
    <div class="col-12 col-sm-6">
      <label class="form-label" for="air-h">Enthalpy, h <span data-unit-for="h">kJ/kg</span></label>
      <input class="form-control" id="air-h" type="number" step="any">
    </div>
    <div class="col-12 col-sm-6">
      <label class="form-label" for="air-u">Internal energy, u <span data-unit-for="u">kJ/kg</span></label>
      <input class="form-control" id="air-u" type="number" step="any">
    </div>
    <div class="col-12 col-sm-6">
      <label class="form-label" for="air-s0">Standard entropy, s<sup>o</sup> <span data-unit-for="s0">kJ/(kg·K)</span></label>
      <input class="form-control" id="air-s0" type="number" step="any">
    </div>
    <div class="col-12 col-sm-6">
      <label class="form-label" for="air-s-plus">Entropy, s<sup>+</sup> <span data-unit-for="s_plus">kJ/(kg·K)</span></label>
      <input class="form-control" id="air-s-plus" type="number" step="any">
    </div>
  </div>

  <p id="air-converter-status" role="status" aria-live="polite" style="margin-top: 1rem;"></p>
</section>

<script src="{{ '/assets/js/ideal-air-converter.js' | relative_url }}" defer></script>
