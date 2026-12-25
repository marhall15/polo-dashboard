/* Interactive, page-local polo tactics board. */
(function () {
  "use strict";

  const root = document.getElementById("simulator");
  if (!root) return;
  const $ = (selector) => root.querySelector(selector);
  const pitch = $("#sim-pitch");
  const svgNS = "http://www.w3.org/2000/svg";
  const colors = { blue: "#75c5ff", red: "#ff998c", ball: "#ffffff" };
  const boards = {};
  let format = "grass";
  let selected = "blue-1";
  let tool = "move";
  let progress = 0;
  let playing = false;
  let frame = 0;
  let lastTime = null;
  let gesture = null;

  function node(tag, attrs, text) {
    const element = document.createElementNS(svgNS, tag);
    Object.entries(attrs || {}).forEach(([key, value]) => element.setAttribute(key, value));
    if (text != null) element.textContent = text;
    return element;
  }

  function formation() {
    const count = format === "grass" ? 4 : 3;
    const entities = [];
    ["blue", "red"].forEach((team) => {
      for (let i = 0; i < count; i++) {
        const x = 0.43 - i * 0.1;
        entities.push({
          id: `${team}-${i + 1}`, team, number: i + 1,
          name: `${team === "blue" ? "Blue" : "Coral"} ${i + 1}`,
          x: team === "blue" ? x : 1 - x,
          y: 0.3 + (i % 2) * 0.4, route: [],
        });
      }
    });
    entities.push({ id: "ball", team: "ball", name: "Ball", x: 0.5, y: 0.5, route: [] });
    return { entities, arrows: [], history: [] };
  }

  function board() { return boards[format]; }
  function active() { return board().entities.find((entity) => entity.id === selected); }
  // 900 units span 300 yd (grass) or 300 ft (arena), so both keep their true aspect ratio.
  function height() { return format === "grass" ? 480 : 450; }
  function xy(point) { return { x: 50 + point.x * 900, y: 40 + point.y * height() }; }
  function snapshot() {
    return JSON.stringify({ entities: board().entities, arrows: board().arrows });
  }
  function remember(before) {
    if (before === snapshot()) return;
    board().history.push(before);
    if (board().history.length > 50) board().history.shift();
  }
  function restore(saved) { Object.assign(board(), JSON.parse(saved)); }
  function announce(message) { $("#sim-status").textContent = message; }

  function drawField() {
    const h = height();
    pitch.setAttribute("viewBox", `0 0 1000 ${h + 80}`);
    const field = $("#sim-field");
    field.replaceChildren();
    field.appendChild(node("rect", {
      x: 50, y: 40, width: 900, height: h,
      fill: format === "grass" ? "#214f36" : "#795c3c",
      stroke: "#d8d8ba", "stroke-width": format === "grass" ? 2 : 8,
      rx: format === "grass" ? 0 : 18,
    }));
    if (format === "grass") {
      for (let i = 0; i < 10; i += 2) {
        field.appendChild(node("rect", { x: 50 + i * 90, y: 40, width: 90, height: h, fill: "#ffffff", opacity: ".025" }));
      }
      [0.1, 0.2, 0.8, 0.9].forEach((fraction) => {
        field.appendChild(node("line", { x1: 50 + fraction * 900, y1: 40, x2: 50 + fraction * 900, y2: 40 + h, stroke: "#d8d8ba", opacity: ".35", "stroke-dasharray": "8 12" }));
      });
    }
    field.appendChild(node("line", { x1: 500, y1: 40, x2: 500, y2: 40 + h, stroke: "#d8d8ba", opacity: ".5", "stroke-dasharray": "8 10" }));
    [50, 950].forEach((x) => {
      const halfGoal = format === "grass" ? 12 : 15; // 8 yd grass goal, 10 ft arena goal
      field.appendChild(node("line", { x1: x, y1: 40 + h / 2 - halfGoal, x2: x, y2: 40 + h / 2 + halfGoal, stroke: "#ffffff", "stroke-width": 9 }));
      if (format === "grass") {
        [-halfGoal, halfGoal].forEach((offset) => {
          field.appendChild(node("circle", { cx: x, cy: 40 + h / 2 + offset, r: 5, fill: "#ffffff", stroke: "#18271e", "stroke-width": 2 }));
        });
      }
    });
    field.appendChild(node("text", { x: 500, y: 25, "text-anchor": "middle", fill: "#a9bcb2", "font-size": 14 }, format === "grass" ? "GRASS / 300 × 160 YD" : "ARENA / 300 × 150 FT"));
  }

  function pathData(points) {
    return points.map((point, index) => {
      const p = xy(point);
      return `${index ? "L" : "M"} ${p.x} ${p.y}`;
    }).join(" ");
  }

  function positionAt(entity, fraction) {
    const points = [entity, ...entity.route];
    const distances = points.slice(1).map((point, index) =>
      Math.hypot((point.x - points[index].x) * 900, (point.y - points[index].y) * height()));
    let remaining = distances.reduce((sum, distance) => sum + distance, 0) * fraction;
    for (let i = 0; i < distances.length; i++) {
      if (remaining <= distances[i] && distances[i] > 0) {
        const t = remaining / distances[i];
        return { x: points[i].x + (points[i + 1].x - points[i].x) * t, y: points[i].y + (points[i + 1].y - points[i].y) * t };
      }
      remaining -= distances[i];
    }
    return points[points.length - 1];
  }

  function drawPositions() {
    board().entities.forEach((entity) => {
      const position = positionAt(entity, progress);
      const point = xy(position);
      const marker = document.getElementById(`sim-${entity.id}`);
      marker.setAttribute("transform", `translate(${point.x} ${point.y})`);
      marker.setAttribute("aria-label", `${entity.name}, ${Math.round(position.x * 100)} percent across, ${Math.round(position.y * 100)} percent down`);
      marker.setAttribute("aria-pressed", String(entity.id === selected));
    });
    $("#sim-progress").value = Math.round(progress * 1000);
    $("#sim-progress").setAttribute("aria-valuetext", `${Math.round(progress * 100)} percent`);
  }

  function drawRoutes() {
    const layer = $("#sim-routes");
    layer.replaceChildren();
    board().entities.forEach((entity) => {
      if (!entity.route.length) return;
      layer.appendChild(node("path", {
        d: pathData([entity, ...entity.route]), fill: "none", stroke: colors[entity.team],
        "stroke-width": 3, "stroke-dasharray": entity.id === "ball" ? "5 7" : "10 6",
        "marker-end": "url(#sim-route-head)", opacity: ".85",
      }));
    });
    board().arrows.forEach((points) => {
      layer.appendChild(node("path", { d: pathData(points), fill: "none", stroke: "#f3d577", "stroke-width": 4, "marker-end": "url(#sim-route-head)" }));
    });
  }

  function render() {
    const markers = $("#sim-markers");
    markers.replaceChildren();
    board().entities.forEach((entity) => {
      const marker = node("g", { id: `sim-${entity.id}`, "data-entity": entity.id, tabindex: 0, role: "button", class: `sim-marker sim-${entity.team}` });
      marker.appendChild(node("circle", { r: entity.id === "ball" ? 12 : 21, fill: colors[entity.team], stroke: "#0b0f0d", "stroke-width": 3 }));
      if (entity.number) marker.appendChild(node("text", { "text-anchor": "middle", dy: ".35em", fill: "#0b0f0d", "font-size": 19, "font-weight": 700 }, entity.number));
      markers.appendChild(marker);
    });
    drawRoutes();
    drawPositions();
    updateControls();
  }

  function updateControls() {
    const hasRoutes = board().entities.some((entity) => entity.route.length);
    $("#sim-play").textContent = playing ? "Pause" : progress === 1 ? "Replay" : "Play";
    $("#sim-play").disabled = !hasRoutes;
    $("#sim-progress").disabled = !hasRoutes;
    $("#sim-undo").disabled = !board().history.length;
    $("#sim-clear-route").disabled = !active().route.length;
    $("#sim-clear").disabled = !hasRoutes && !board().arrows.length;
    $("#sim-entity").value = selected;
    root.querySelectorAll("[data-tool]").forEach((button) => button.setAttribute("aria-pressed", String(button.dataset.tool === tool)));
    $("#sim-help").textContent = tool === "move"
      ? "Drag a numbered rider or the white ball to position it. Keyboard: focus a marker and use arrow keys (Shift for larger steps)."
      : tool === "route"
        ? "Choose a rider or ball, then drag or tap on the pitch to add its route. Repeat to extend. Keyboard: focus a marker and use arrow keys to add waypoints."
        : "Drag on the pitch to sketch a gold tactical arrow. Arrows are annotations, not movement routes.";
  }

  function pause() {
    playing = false;
    cancelAnimationFrame(frame);
    lastTime = null;
    updateControls();
  }

  function rewind() {
    pause();
    progress = 0;
    drawPositions();
    updateControls();
  }

  function tick(time) {
    if (!playing) return;
    if (lastTime != null) progress = Math.min(1, progress + (time - lastTime) / (Number($("#sim-duration").value) * 1000));
    lastTime = time;
    drawPositions();
    if (progress === 1) {
      pause();
      announce("Play complete. Replay or rewind to edit the starting formation.");
    } else frame = requestAnimationFrame(tick);
  }

  function pointFromEvent(event) {
    const point = new DOMPoint(event.clientX, event.clientY).matrixTransform(pitch.getScreenCTM().inverse());
    return { x: Math.max(0.025, Math.min(0.975, (point.x - 50) / 900)), y: Math.max(0.04, Math.min(0.96, (point.y - 40) / height())) };
  }

  function extendRoute(point) {
    const entity = active();
    const previous = entity.route[entity.route.length - 1] || entity;
    if (Math.hypot((point.x - previous.x) * 900, (point.y - previous.y) * height()) >= 4) entity.route.push(point);
  }

  pitch.addEventListener("pointerdown", (event) => {
    if (gesture || !event.isPrimary || event.button !== 0) return;
    const target = event.target.closest("[data-entity]");
    if (tool === "move" && !target) return;
    rewind();
    if (target && tool !== "arrow") selected = target.dataset.entity;
    const before = snapshot();
    const point = pointFromEvent(event);
    gesture = { before, pointerId: event.pointerId, start: point, moved: false };
    if (tool === "route") extendRoute(point);
    if (tool === "arrow") board().arrows.push([point, point]);
    pitch.setPointerCapture(event.pointerId);
    if (target) target.focus();
    drawRoutes();
    drawPositions();
    updateControls();
    event.preventDefault();
  });

  pitch.addEventListener("pointermove", (event) => {
    if (!gesture || event.pointerId !== gesture.pointerId) return;
    const point = pointFromEvent(event);
    if (Math.hypot(point.x - gesture.start.x, point.y - gesture.start.y) < 0.004 && !gesture.moved) return;
    gesture.moved = true;
    if (tool === "move") {
      Object.assign(active(), point);
    } else if (tool === "route") extendRoute(point);
    else board().arrows[board().arrows.length - 1][1] = point;
    drawRoutes();
    drawPositions();
  });

  function finishGesture(event, cancelled) {
    if (!gesture || event.pointerId !== gesture.pointerId) return;
    if (cancelled || (tool === "arrow" && !gesture.moved)) restore(gesture.before);
    else remember(gesture.before);
    gesture = null;
    render();
  }
  pitch.addEventListener("pointerup", (event) => finishGesture(event, false));
  pitch.addEventListener("pointercancel", (event) => finishGesture(event, true));
  pitch.addEventListener("lostpointercapture", (event) => finishGesture(event, true));

  pitch.addEventListener("keydown", (event) => {
    const marker = event.target.closest("[data-entity]");
    if (!marker) return;
    const directions = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };
    if (!directions[event.key] && event.key !== "Enter" && event.key !== " ") return;
    event.preventDefault();
    rewind();
    selected = marker.dataset.entity;
    const entity = active();
    const before = snapshot();
    if (directions[event.key]) {
      const start = tool === "route" && entity.route.length ? entity.route[entity.route.length - 1] : entity;
      const step = event.shiftKey ? 0.05 : 0.01;
      const [dx, dy] = directions[event.key];
      const point = { x: Math.max(0.025, Math.min(0.975, start.x + dx * step)), y: Math.max(0.04, Math.min(0.96, start.y + dy * step)) };
      if (tool === "route") extendRoute(point);
      else if (tool === "move") Object.assign(entity, point);
      remember(before);
      drawRoutes();
    }
    drawPositions();
    updateControls();
  });

  root.querySelectorAll("[data-tool]").forEach((button) => button.addEventListener("click", () => {
    pause();
    tool = button.dataset.tool;
    updateControls();
  }));
  $("#sim-entity").addEventListener("change", (event) => {
    selected = event.target.value;
    drawPositions();
    updateControls();
  });
  $("#sim-play").addEventListener("click", () => {
    if (playing) {
      pause();
      announce("Playback paused.");
      return;
    }
    if (progress === 1) progress = 0;
    playing = true;
    lastTime = null;
    updateControls();
    announce("Playing all rider and ball routes together.");
    frame = requestAnimationFrame(tick);
  });
  $("#sim-rewind").addEventListener("click", () => { rewind(); announce("Back at the starting formation."); });
  $("#sim-progress").addEventListener("input", (event) => {
    pause();
    progress = Number(event.target.value) / 1000;
    drawPositions();
    updateControls();
  });

  function edit(action, message) {
    rewind();
    const before = snapshot();
    action();
    remember(before);
    render();
    announce(message);
  }
  $("#sim-clear-route").addEventListener("click", () => edit(() => { active().route = []; }, "Selected route cleared."));
  $("#sim-clear").addEventListener("click", () => edit(() => {
    board().entities.forEach((entity) => { entity.route = []; });
    board().arrows = [];
  }, "All routes and tactical arrows cleared. Positions kept."));
  $("#sim-reset").addEventListener("click", () => edit(() => {
    const fresh = formation();
    board().entities = fresh.entities;
    board().arrows = [];
  }, "Starting formation restored. Undo edit to recover your play."));
  $("#sim-undo").addEventListener("click", () => {
    rewind();
    const previous = board().history.pop();
    if (previous) restore(previous);
    render();
    announce("Last edit undone.");
  });

  function loadFormat() {
    if (!boards[format]) boards[format] = formation();
    selected = "blue-1";
    const select = $("#sim-entity");
    select.replaceChildren();
    board().entities.forEach((entity) => {
      const option = document.createElement("option");
      option.value = entity.id;
      option.textContent = entity.name;
      select.appendChild(option);
    });
    drawField();
    render();
    announce(`${format === "grass" ? "Grass, four riders per team" : "Arena, three riders per team"}. Ready to plan.`);
  }
  $("#sim-format").addEventListener("change", (event) => {
    rewind();
    format = event.target.value;
    loadFormat();
  });
  loadFormat();
})();
