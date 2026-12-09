/**
 * Lee los CSV de la carpeta datos/ y actualiza banner, noticias, galeria,
 * documentos y enlaces sin modificar el HTML.
 * Delimitador: punto y coma. Codificacion: UTF-8.
 */
(function () {
  function parseCsv(text) {
    text = String(text || "").replace(/^\uFEFF/, "").replace(/\r\n/g, "\n").replace(/\r/g, "\n");
    var rows = [];
    var row = [];
    var cur = "";
    var quoted = false;
    for (var i = 0; i < text.length; i++) {
      var c = text.charAt(i);
      if (quoted) {
        if (c === '"') {
          if (text.charAt(i + 1) === '"') { cur += '"'; i++; }
          else quoted = false;
        } else cur += c;
      } else if (c === '"') quoted = true;
      else if (c === ";") { row.push(cur); cur = ""; }
      else if (c === "\n") { row.push(cur); rows.push(row); row = []; cur = ""; }
      else cur += c;
    }
    if (cur.length || row.length) { row.push(cur); rows.push(row); }
    if (!rows.length) return [];
    var headers = rows[0].map(function (h) { return h.trim(); });
    return rows.slice(1).filter(function (r) {
      return r.some(function (cell) { return String(cell || "").trim(); });
    }).map(function (r) {
      var obj = {};
      headers.forEach(function (h, idx) { obj[h] = String(r[idx] || "").trim(); });
      return obj;
    });
  }

  function activo(value) {
    var s = String(value || "SI").toUpperCase();
    return s !== "NO" && s !== "0" && s !== "FALSE";
  }

  function esc(value) {
    var amp = String.fromCharCode(38);
    var lt = String.fromCharCode(60);
    var gt = String.fromCharCode(62);
    var quot = String.fromCharCode(34);
    var apos = String.fromCharCode(39);
    return String(value || "").split("").map(function (ch) {
      if (ch === amp) return amp + "amp;";
      if (ch === lt) return amp + "lt;";
      if (ch === gt) return amp + "gt;";
      if (ch === quot) return amp + "quot;";
      if (ch === apos) return amp + "#39;";
      return ch;
    }).join("");
  }

  function tituloHtml(value) {
    return esc(value).replace(/\s*\|\s*/g, "<br>");
  }

  function porOrden(a, b) {
    return (parseInt(a.orden, 10) || 0) - (parseInt(b.orden, 10) || 0);
  }

  function load(name) {
    return fetch("datos/" + name + ".csv?v=" + Date.now())
      .then(function (res) { return res.ok ? res.text() : ""; })
      .then(parseCsv)
      .catch(function () { return []; });
  }

  function applyBanner(rows) {
    var slides = document.querySelectorAll(".carousel-slide");
    if (!slides.length || !rows.length) return;
    rows.filter(function (r) { return activo(r.activo); }).sort(porOrden).forEach(function (r, index) {
      var slide = slides[index];
      if (!slide) return;
      var img = slide.querySelector("img");
      if (img && r.imagen) {
        img.src = r.imagen;
        if (r.titulo) img.alt = r.titulo.replace(/\|/g, " ");
      }
      var title = slide.querySelector(".slide-title");
      if (title && r.titulo) title.innerHTML = tituloHtml(r.titulo);
      var quote = slide.querySelector(".slide-quote");
      if (quote && r.cita) quote.textContent = r.cita;
      var desc = slide.querySelector(".slide-desc");
      if (desc && r.descripcion) desc.textContent = r.descripcion;
      var btn = slide.querySelector(".slide-actions a");
      if (btn) {
        if (r.enlace) btn.setAttribute("href", r.enlace);
        if (r.texto_boton) btn.textContent = r.texto_boton;
      }
    });
  }

  function applyNoticias(rows) {
    if (!/noticias\.html/i.test(location.pathname)) return;
    var grid = document.querySelector("main .grid-3");
    if (!grid || !rows.length) return;
    var visibles = rows.filter(function (r) { return activo(r.activo); }).sort(porOrden);
    if (!visibles.length) return;
    grid.innerHTML = visibles.map(function (r) {
      var enlace = r.enlace
        ? '<p><a href="' + esc(r.enlace) + '">Leer mas</a></p>'
        : "";
      return '<article class="card">' +
        '<div class="card-image"><img src="' + esc(r.imagen) + '" alt="' + esc(r.titulo) + '" loading="lazy"></div>' +
        '<span class="pill-badge pill-success" style="align-self:flex-start;margin-bottom:0.5rem;">' + esc(r.categoria) + '</span>' +
        '<h2 class="card-title" style="font-size:1.25rem;">' + esc(r.titulo) + '</h2>' +
        '<div style="font-size:0.8rem;color:var(--color-slate-400);margin-bottom:0.75rem;">' + esc(r.autor) + '</div>' +
        '<div class="card-body"><p>' + esc(r.resumen) + '</p>' + enlace + '</div>' +
        '</article>';
    }).join("");
  }

  function applyGaleria(rows) {
    var grid = document.querySelector(".gallery-grid");
    if (!grid || !rows.length) return;
    var visibles = rows.filter(function (r) { return activo(r.activo); }).sort(porOrden);
    if (!visibles.length) return;
    grid.innerHTML = visibles.map(function (r) {
      var cat = r.categoria || "escolar";
      var pie = r.pie || r.titulo;
      return '<div class="gallery-item" data-category="' + esc(cat) + '" tabindex="0" role="button" aria-label="Ver imagen ampliada: ' + esc(r.titulo) + '">' +
        '<img src="' + esc(r.imagen) + '" alt="' + esc(r.titulo) + '" loading="lazy">' +
        '<div class="gallery-caption-overlay">' + esc(pie) + '</div></div>';
    }).join("");
  }

  function applyDocumentos(rows) {
    rows.filter(function (r) { return activo(r.activo) && r.id && r.ruta; }).forEach(function (r) {
      document.querySelectorAll('[data-doc-id="' + r.id + '"]').forEach(function (link) {
        link.setAttribute("href", r.ruta);
      });
    });
  }

  function applyEnlaces(rows) {
    var sapred = rows.filter(function (r) { return r.id === "sapred" && activo(r.activo) && r.ruta; })[0];
    if (sapred) {
      document.querySelectorAll('a[href*="sapred.com"]').forEach(function (link) {
        link.setAttribute("href", sapred.ruta);
      });
    }
    var correo = rows.filter(function (r) { return r.id === "correo" && activo(r.activo) && r.ruta; })[0];
    if (correo) {
      document.querySelectorAll('a[href^="mailto:"]').forEach(function (link) {
        link.setAttribute("href", correo.ruta);
      });
    }
    var tel = rows.filter(function (r) { return r.id === "telefono" && activo(r.activo) && r.ruta; })[0];
    if (tel) {
      document.querySelectorAll('a[href^="tel:"]').forEach(function (link) {
        link.setAttribute("href", tel.ruta);
      });
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    load("banner").then(applyBanner);
    load("noticias").then(applyNoticias);
    load("galeria").then(applyGaleria);
    load("documentos").then(applyDocumentos);
    load("enlaces").then(applyEnlaces);
  });
})();
