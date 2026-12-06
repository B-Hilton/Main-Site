---
layout: page
title: "Promptly: Вэб сургалтын цөмийн реакторын симуляци"
description: "Бийрээр материал сонгон зурдаг 2D WebGL дулааны симуляци."
img: assets/img/no_image.png
importance: 5
category: STEM
permalink: /mn/projects/webgl-reactor/
lang: mn
translation_url: /projects/webgl-reactor/
---


<p>
  Жишээ загвар сонгох эсвэл торон дээр материалын байрлалыг зураад Simulate товчийг дарна уу.
  Динамик материалд зөвхөн Through хөргөлт хэрэглэнэ: ус, агаар, натрийн бүх эс физикийн алхам бүрд урсгалын хурдны хувь хэмжээгээр 300 K рүү хөрнө; эсүүдийн хооронд дулаан шилжихгүй. Эдгээрийн дулаан дамжуулалт өгөгдсөн үндсэн утгаасаа дөрөв дахин их.
  Нейтроны зам дагуух харилцан үйлчлэлийг нийт огтлолоор тодорхойлно. U235, Pu-239, LEU, HALEU-д энергиэс хамаарах өгөгдсөн магадлалаар хуваагдал, баригдалт, эсвэл уян харимхай сарнилыг сонгоно. LEU ба HALEU-ийн нийт огтлол, харилцан үйлчлэлийн магадлал, нейтроны гарц нь U-235/U-238-ын урьдчилан тооцсон холимог өгөгдөлтэй. Хуваагдал U235, LEU, HALEU-д 201 MeV, Pu-239-д 210 MeV энерги ялгаруулж, энергиэс хамаарах дундаж нейтроны тоог хөрш бүхэл тоонд хазайлтгүй санамсаргүй тоймлон үүсгэнэ. Шинэ нейтронууд хавтгайд санамсаргүй чиглэлтэй, 2 MeV дундаж ба 1.6 MeV стандарт хазайлттай эерэг энергийн тархалтаас сонгогдоно. Хуваагддаг материал дахь уян харимхай сарнил чиглэлийг санамсаргүй болгож, кинетик энергийг 0.8% бууруулна. Усны нейтрон уян харимхай сарниж, кинетик энергийнхээ 0–100%-ийн хооронд хэвийн тархалтаар сонгосон хувийг хадгална (дундаж 50%); агаарт 75.8–100% (дундаж 87.9%), натрид 84–100% (дундаж 92%).
  0.025 eV-ээс доош энергид ус харилцан үйлчлэл бүрд 2%, агаар 14% баригдах магадлалтай. 0.08 eV-ээс доош үед натрийн баригдах магадлал 18%. Бетон ба ган тус тус 5.88%, 1.83% кинетик энерги алдаж сарнина; 0.03 eV-ээс доош үед баригдах магадлал нь 1.7%, 17.5%. Pb-208 үргэлж 0.485% энерги алдаж сарнина. Cd-113 нь 0.8 eV-ээс доош энергид баригдана, 0.8 eV–10 keV хооронд баригдах магадлал 80%, харин 10 keV-ээс дээш үргэлж 0.8% энерги алдаж сарнина. Бусад материал дахь харилцан үйлчлэл одоогоор бүрэн шингээлттэй. Нэмэгдсэн 9Be, Zircaloy, графит үргэлж сарниж, нейтроны кинетик энергийн 88.8%, 98.89%, 91.6%-ийг тус тус хадгална. Нийт огтлолыг өгсөн микроскоп огтлолын өгөгдөл болон атомын тоон нягтыг ашиглан тооцдог.
</p>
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
      <p style="margin: -0.4rem 0 0.75rem;">Vertical ба Horizontal нь хөдөлгөөнт савааны маск зурна. Up/Down нь босоо маскийг хөдөлгөж, бүх бөмбөрийг эргүүлнэ; Left/Right нь хэвтээ маскийг хөдөлгөнө. Урьдчилан бэлдсэн түлшний саваа нь сонгосон материалыг ашиглан 40 нүд урт байна. Босоо савааны дээд нүд, хэвтээ савааны зүүн нүдийг дарж байрлуулна. Саваа бүр бүтээсэн дарааллаар нийтлэг 0–9 ID авна: 1/q, 2/w, 3/e, 4/r, 5/t, 6/y, 7/u, 8/i, 9/o, 0/p. Тоонууд дээш/баруун, үсгүүд доош/зүүн хөдөлгөнө. Space нь бүх хөдөлгөөнт саваа болон бөмбөрийг эхний байрлалд буцаана.</p>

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
      <p id="webgl-reactor-boundary-deleted-average" role="status" aria-live="polite">Boundary deletions (8-step avg): 0.00 / physics step</p>
      <button type="button" id="webgl-reactor-toggle" aria-pressed="true">Pause</button>
      <p id="webgl-reactor-status" role="status" aria-live="polite">Playing · 0.00 s</p>
      <p id="webgl-reactor-average" role="status" aria-live="polite">Average temperature: —</p>
      <button type="button" id="webgl-reactor-reset">Reset</button>
      <button type="button" id="webgl-reactor-edit" style="display: block; margin-top: 0.5rem;">Back to Drawing</button>
    </aside>

    <aside id="webgl-reactor-flow-controls" style="min-width: 0;">
      <label for="webgl-reactor-flow-speed"><strong>Through-Flow Speed: <output id="webgl-reactor-flow-speed-value">0.0 m/s</output></strong></label>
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

<p id="webgl-reactor-help" style="margin-top: 0.75rem;">
  Хавтан нь 10 м × 10 м хэмжээтэй, 1 мм зузаантай бөгөөд материалын тор нь 200 × 200 нүдтэй. Эхлээд вакуум байна; 1–50 нүдний хэмжээтэй дөрвөлжин бийрээр бетон, ган, ус, агаар, U235, LEU, HALEU, Cd-113, Pb-208, Pu-239 эсвэл Na-23 зурж болно. Нэг нүдэнд 0–9, A–Z, дараа нь a–z тэмдэгтээс нэгийг ашигласан 200 × 200 текстэн торыг TXT хэлбэрээр экспортлох эсвэл оруулна; эхний мөр нь торны дээд мөр, 0 нь вакуум. F–z ID одоогоор тусгаарлагч нүд болон симуляцлагдаж, бетоны дулаан багтаамжийг хэрэглэнэ. Бетон, ган, U235, LEU, HALEU, Cd-113, Pb-208, Pu-239 нь статик; ус, агаар, Na-23 нь сонгосон Through хурдны дагуу хөрнө, хавтгай дотор дулаан шилжүүлэхгүй. Тэдгээрийн дулаан дамжуулалт үндсэн утгаасаа дөрөв дахин их. LEU ба HALEU-ийн дулааны шинж U235-тэй адил. Дулаан дамжуулалтын ерөнхий үржүүлэгч нь дулаан дамжуулалт, хилийн дулаан алдагдал, Through хөргөлтийг хэмжээсээр нь үржүүлнэ. Нэг дэлгэцийн кадрт хийх физикийн алхмын тоог 0–100 хүртэл сонгоно.
  Нейтрон/сек хяналтын анхны утга 0. Үүсгэх шалгалт дөрөв дэх физикийн алхам бүрд ажиллаж, U235, LEU, HALEU эсвэл Pu-239 агуулсан санамсаргүй нүдийг сонгоно; амьд бөөмийн дээд тоо 4,096. Гаднаас үүсгэх нейтроны энергийг 1 eV–10 MeV хооронд жигд сонгоно. Хуваагдлын дулааны импульс нэг физикийн алхам үргэлжилнэ; U235, LEU, HALEU-ийн 201 MeV хуваагдал 1,000 W импульс ялгаруулна (өмнөх жишгээс хоёр дахин их), Pu-239-ийн дулааны импульс 210 MeV-тэй нь харьцуулсан хэмжээгээр нэмэгдэнэ. Баригдалт болон хуваагдал биш харилцан үйлчлэл дулаан нэмэхгүй. Нийт огтлолын нягтруулсан хүснэгт 2%-ийн дасан зохицох алдааны хязгаар болон логарифм хэш хайлт ашиглана. Нейтроныг дүрслэхгүй.
  Экспортолсон болон импортолсон материалын тор бүх материалын ID-г хадгална. Through хөргөлтөөр зайлуулсан дулааныг 40%-ийн үр ашигтай дулааны чадлаар харуулна. Статик захын материал 300 K орчинтой дулаан солилцоно. Кадрын алхмын тохиргоо нь дулааны шинэчлэлээс гадна нейтроны нисэлтийн нарийвчлалд нөлөөлнө. Play/Pause товч симуляцыг эхлүүлэх эсвэл түр зогсооно; Space нь хөдөлгөөнт саваа болон бөмбөрийг эхний байрлалд буцаана.
</p>

<script src="{{ '/assets/js/webgl-reactor.js' | relative_url | bust_file_cache }}" defer></script>


