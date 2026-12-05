/* 基础学科档案 — client behaviour: Mermaid render + TOC tracking. */
(function () {
  "use strict";

  // ---- Mermaid ----------------------------------------------------------
  var diagrams = Array.prototype.slice.call(document.querySelectorAll(".mermaid"));
  if (diagrams.length && window.mermaid) {
    try {
      window.mermaid.initialize({
        startOnLoad: false,
        securityLevel: "strict",
        theme: "base",
        suppressErrorRendering: true,
        fontFamily: '"Noto Sans SC","PingFang SC","Microsoft YaHei",system-ui,sans-serif',
        themeVariables: {
          primaryColor: "#f2f5f8",
          primaryTextColor: "#0e141b",
          primaryBorderColor: "#a9b3bf",
          lineColor: "#5c6874",
          secondaryColor: "#fbf0ec",
          tertiaryColor: "#ffffff",
          fontSize: "14px",
          cScale0: "#e8edf3", cScale1: "#dde5ee", cScale2: "#d1dce8", cScale3: "#c5d3e1",
          cScale4: "#b9cada", cScale5: "#adc0d3", cScale6: "#a1b7cc", cScale7: "#95adc5",
          cScale8: "#89a4be", cScale9: "#7d9ab7", cScale10: "#7191b0", cScale11: "#6688a9",
          cScaleLabel0: "#0e141b", cScaleLabel1: "#0e141b", cScaleLabel2: "#0e141b", cScaleLabel3: "#0e141b",
          cScaleLabel4: "#0e141b", cScaleLabel5: "#0e141b", cScaleLabel6: "#0e141b", cScaleLabel7: "#0e141b",
          cScaleLabel8: "#0e141b", cScaleLabel9: "#0e141b", cScaleLabel10: "#0e141b", cScaleLabel11: "#0e141b"
        },
        flowchart: { curve: "basis", htmlLabels: false, padding: 12 },
        mindmap: { padding: 10 }
      });
      window.mermaid.run({ nodes: diagrams }).catch(function (err) {
        console.error("[mermaid]", err);
      });
    } catch (err) {
      console.error("[mermaid init]", err);
    }
  }

  // ---- TOC active section ----------------------------------------------
  var links = Array.prototype.slice.call(document.querySelectorAll(".toc-list a[href^='#']"));
  if (links.length && "IntersectionObserver" in window) {
    var byId = {};
    links.forEach(function (a) { byId[a.getAttribute("href").slice(1)] = a; });
    var headings = Array.prototype.slice.call(document.querySelectorAll(".prose h2[id], .prose h3[id]"));
    var current = null;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var link = byId[entry.target.id];
        if (!link || link === current) return;
        if (current) current.classList.remove("active");
        current = link;
        current.classList.add("active");
      });
    }, { rootMargin: "-15% 0px -70% 0px", threshold: 0 });
    headings.forEach(function (h) { io.observe(h); });
  }
})();