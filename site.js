// SPDX-License-Identifier: Apache-2.0

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

function installNetwork() {
  const network = document.querySelector(".network");
  const canvas = network.querySelector(".network-body");
  const diagram = canvas.querySelector("svg.network-lines");
  const core = canvas.querySelector(".node-core");
  const caption = network.querySelector("#route-caption");
  const buttons = [...canvas.querySelectorAll("button[data-route]")];
  const services = [...canvas.querySelectorAll(".network-services li")];
  const inputs = [...diagram.querySelectorAll("[data-input]")];
  const branches = [...diagram.querySelectorAll("[data-branch]")];
  const traces = [...diagram.querySelectorAll(".branch-trace")];
  const routeTrace = diagram.querySelector(".route-trace");
  const signal = diagram.querySelector(".signal");
  const routes = {
    schoolops: "SchoolOps dùng Core xử lý quy trình cơ sở vật chất.",
    ecotrack: "Eco-Track dùng Core xác minh dữ liệu PM2.5 và đối soát kết luận.",
  };
  let animations = [];
  let frame;
  let finishPulse;

  function clearPulse() {
    cancelAnimationFrame(frame);
    window.clearTimeout(finishPulse);
    for (const animation of animations) animation.cancel();
    animations = [];
    network.classList.remove("is-signalling");
    signal.style.opacity = "0";
  }

  function curvedLink(from, to, vertical) {
    const middle = vertical ? (from.y + to.y) / 2 : (from.x + to.x) / 2;
    const controls = vertical ? `${from.x} ${middle} ${to.x} ${middle}` : `${middle} ${from.y} ${middle} ${to.y}`;
    return `M${from.x} ${from.y} C${controls} ${to.x} ${to.y}`;
  }

  function drawConnections() {
    const area = canvas.getBoundingClientRect();
    if (!area.width || !area.height) return;
    diagram.setAttribute("viewBox", `0 0 ${area.width} ${area.height}`);
    const vertical = getComputedStyle(canvas).getPropertyValue("--flow-axis").trim() === "vertical";
    const bounds = (node) => {
      const box = node.getBoundingClientRect();
      const left = box.left - area.left;
      const top = box.top - area.top;
      return { left, top, right: left + box.width, bottom: top + box.height, x: left + box.width / 2, y: top + box.height / 2 };
    };
    const hub = bounds(core);
    const entry = vertical ? { x: hub.x, y: hub.top } : { x: hub.left, y: hub.y };
    const exit = vertical ? { x: hub.x, y: hub.bottom } : { x: hub.right, y: hub.y };

    buttons.forEach((button, index) => {
      const box = bounds(button);
      const start = vertical ? { x: box.x, y: box.bottom } : { x: box.right, y: box.y };
      inputs[index].setAttribute("d", curvedLink(start, entry, vertical));
    });
    services.forEach((service, index) => {
      const box = bounds(service);
      if (!vertical) {
        branches[index].setAttribute("d", curvedLink(exit, { x: box.left, y: box.y }, false));
        return;
      }
      const left = box.x < hub.x;
      const end = left ? box.right : box.left;
      const bend = Math.min(9, Math.abs(end - exit.x));
      branches[index].setAttribute("d", `M${exit.x} ${exit.y} V${box.y - bend} Q${exit.x} ${box.y} ${exit.x + (left ? -bend : bend)} ${box.y} H${end}`);
    });
  }

  function animateTrace(trace, path, delay, duration) {
    trace.setAttribute("d", path.getAttribute("d"));
    animations.push(trace.animate([
      { strokeDashoffset: .22, opacity: 0 },
      { opacity: .9, offset: .22 },
      { strokeDashoffset: -1.19, opacity: 0 },
    ], { delay, duration, easing: "linear" }));
  }

  function playPulse() {
    clearPulse();
    if (reducedMotion.matches || document.hidden || typeof routeTrace.animate !== "function") return;
    const active = inputs.find((path) => path.dataset.input === network.dataset.route);
    const length = active.getTotalLength();
    if (!length) return;

    network.classList.add("is-signalling");
    animateTrace(routeTrace, active, 0, 575);
    traces.forEach((trace, index) => animateTrace(trace, branches[index], 435 + index * 45, 510));
    const start = performance.now();
    const fly = (now) => {
      const progress = Math.min((now - start) / 540, 1);
      const point = active.getPointAtLength(progress * length);
      signal.setAttribute("cx", point.x);
      signal.setAttribute("cy", point.y);
      signal.style.opacity = String(Math.min(1, progress * 12, (1 - progress) * 8));
      if (progress < 1) frame = requestAnimationFrame(fly);
    };
    frame = requestAnimationFrame(fly);
    finishPulse = window.setTimeout(clearPulse, 1120);
  }

  network.querySelector(".network-hint").hidden = false;
  drawConnections();
  document.fonts?.ready.then(drawConnections);
  if ("ResizeObserver" in window) {
    new ResizeObserver(drawConnections).observe(canvas);
  } else {
    window.addEventListener("resize", drawConnections);
  }
  if ("IntersectionObserver" in window) {
    const entrance = new IntersectionObserver(([entry]) => {
      if (entry.intersectionRatio < .45) return;
      entrance.disconnect();
      playPulse();
    }, { threshold: .45 });
    entrance.observe(network);
  }
  for (const button of buttons) {
    button.addEventListener("click", () => {
      const route = button.dataset.route;
      network.dataset.route = route;
      for (const item of buttons) item.setAttribute("aria-pressed", String(item === button));
      caption.textContent = routes[route];
      playPulse();
    });
  }
  reducedMotion.addEventListener("change", clearPulse);
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) clearPulse();
  });
}

function installPlayer(player) {
  const video = player.querySelector("video");
  const play = player.querySelector(".video-play");
  video.controls = false;
  play.hidden = false;

  function showControls() {
    video.controls = true;
    play.hidden = true;
  }

  video.addEventListener("play", showControls);
  play.addEventListener("click", (event) => {
    showControls();
    if (event.detail === 0) video.focus({ preventScroll: true });
    video.play().catch(() => video.focus({ preventScroll: true }));
  });
}

function installTabset(tabset) {
  const list = tabset.firstElementChild;
  const tabs = [...list.querySelectorAll("a[href^='#']")];
  const panels = tabs.map((tab) => document.getElementById(tab.hash.slice(1)));
  let selected = -1;
  let entrance;
  list.setAttribute("role", "tablist");

  function activate(index, focus = false) {
    if (selected === index) return;
    for (const [position, tab] of tabs.entries()) {
      const active = index === position;
      if (!active && !panels[position].hidden) {
        panels[position].dispatchEvent(new Event("sirocco:deactivate"));
      }
      tab.setAttribute("aria-selected", String(active));
      tab.tabIndex = active ? 0 : -1;
      panels[position].hidden = !active;
    }
    entrance?.cancel();
    if (selected !== -1 && !reducedMotion.matches) {
      entrance = panels[index].animate([
        { opacity: .65, transform: "translateY(5px)" },
        { opacity: 1, transform: "translateY(0)" },
      ], { duration: 270, easing: "cubic-bezier(.16, 1, .3, 1)" });
    }
    selected = index;
    if (focus) tabs[index].focus();
  }

  for (const [index, tab] of tabs.entries()) {
    const panel = panels[index];
    tab.setAttribute("role", "tab");
    tab.setAttribute("aria-controls", panel.id);
    panel.setAttribute("role", "tabpanel");
    panel.tabIndex = 0;
    tab.addEventListener("click", (event) => {
      event.preventDefault();
      activate(index);
    });
    tab.addEventListener("keydown", (event) => {
      const nextTab = {
        ArrowLeft: (index + tabs.length - 1) % tabs.length,
        ArrowRight: (index + 1) % tabs.length,
        Home: 0,
        End: tabs.length - 1,
      }[event.key];
      if (nextTab === undefined) return;
      event.preventDefault();
      activate(nextTab, true);
    });
  }
  function syncHash() {
    const index = tabs.findIndex((tab) => tab.hash === window.location.hash);
    if (index >= 0) activate(index);
  }
  const initial = tabs.findIndex((tab) => tab.hash === window.location.hash);
  activate(initial < 0 ? 0 : initial);
  window.addEventListener("hashchange", syncHash);
}

function installFlow(flow) {
  const steps = [...flow.querySelectorAll(".flow-steps li")];
  const detail = flow.querySelector(".flow-detail");
  const description = detail.querySelector("p");
  const run = detail.querySelector("[data-run]");
  let timer;

  function show(index) {
    steps.forEach((step, position) => {
      const button = step.querySelector("button");
      if (position === index) button.setAttribute("aria-current", "step");
      else button.removeAttribute("aria-current");
    });
    const content = steps[index].querySelector("p");
    description.replaceChildren(...[...content.childNodes].map((node) => node.cloneNode(true)));
  }

  function stop() {
    window.clearInterval(timer);
    timer = undefined;
    run.textContent = "Chạy minh họa";
  }

  steps.forEach((step, index) => {
    step.querySelector("p").hidden = true;
    step.querySelector("button").addEventListener("click", () => {
      stop();
      show(index);
    });
  });
  detail.hidden = false;
  show(0);

  run.addEventListener("click", () => {
    if (timer !== undefined) {
      stop();
      return;
    }
    let index = 0;
    show(index);
    run.textContent = "Dừng minh họa";
    timer = window.setInterval(() => {
      index += 1;
      if (index === steps.length) stop();
      else show(index);
    }, 3900);
  });

  flow.addEventListener("sirocco:deactivate", stop);
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) stop();
  });
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) stop();
    });
    observer.observe(flow);
  }
}

function installCopy(button) {
  const code = document.getElementById(button.dataset.copy);
  const status = button.closest("[data-command]").querySelector(".copy-status");
  if (!navigator.clipboard || !code) return;

  button.hidden = false;
  button.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(code.textContent);
      status.textContent = "Đã sao chép lệnh.";
    } catch {
      const range = document.createRange();
      range.selectNodeContents(code);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      status.textContent = "Lệnh đã được chọn. Nhấn Ctrl+C hoặc ⌘C để sao chép.";
    }
  });
}

installNetwork();
document.querySelectorAll("[data-player]").forEach(installPlayer);
document.querySelectorAll("[data-tabset]").forEach(installTabset);
document.querySelectorAll("[data-flow]").forEach(installFlow);
document.querySelectorAll("[data-copy]").forEach(installCopy);
