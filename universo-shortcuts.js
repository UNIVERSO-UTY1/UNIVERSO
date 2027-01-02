(() => {
  const META = {
    "Go Live": {
      tag: "Broadcast",
      desc: "Start live broadcasts and manage authorised viewer participation.",
      actions: ["Preview camera stream", "Set viewer access", "Open channels"]
    },
    "Rewards": {
      tag: "Achievements",
      desc: "Track UNIVERSO rewards, streak achievements, and eligible activities.",
      actions: ["View progress", "Check eligibility", "Refresh status"]
    },
    "Communities": {
      tag: "Circles",
      desc: "Discover, join, and participate in UNIVERSO communities.",
      actions: ["Browse groups", "Open Connect", "My memberships"]
    },
    "Business": {
      tag: "Universo Business",
      desc: "Access your UNIVERSO Business profile, tools, and dashboard.",
      actions: ["Open Profile", "Storefront checklist", "Audience insights"]
    },
    "Moments": {
      tag: "24h Stories",
      desc: "Share and view temporary photo, video, and text moments.",
      actions: ["Load Moments", "Post Moment"]
    },
    "Content": {
      tag: "Long-Form",
      desc: "Explore articles, educational guides, and published media.",
      actions: ["Latest posts", "Saved items"]
    },
    "Shorts": {
      tag: "Vertical Video",
      desc: "Watch and publish short-form vertical videos with smooth scrolling.",
      actions: ["Open composer", "Browse video posts"]
    },
    "Discover": {
      tag: "Explore",
      desc: "Find creators, communities, posts, and trending interests.",
      actions: ["Search UNIVERSO", "Top channels"]
    },
    "Pulse": {
      tag: "Live Activity",
      desc: "Follow trending topics, discussions, and platform activity.",
      actions: ["Refresh feed", "Open channels"]
    },
    "Universo": {
      tag: "Global World",
      desc: "One World. Endless Connections — global discovery across cultures and interests.",
      actions: ["Global feed", "Saved collection"]
    }
  };

  function ensureSheet() {
    let dlg = document.getElementById("uvo-shortcut-sheet");
    if (dlg) return dlg;
    dlg = document.createElement("dialog");
    dlg.id = "uvo-shortcut-sheet";
    dlg.style.cssText = [
      "width:min(94vw,460px)",
      "border:1px solid rgba(68,230,118,0.45)",
      "border-radius:20px",
      "padding:18px",
      "background:linear-gradient(180deg,#093b1b,#041b0c)",
      "color:#f3fff7",
      "box-shadow:0 18px 48px rgba(0,0,0,0.65)"
    ].join(";");
    dlg.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;">
        <div>
          <div id="uvo-sh-tag" style="font-size:.72rem;letter-spacing:.08em;text-transform:uppercase;color:#7dff9e;font-weight:700;"></div>
          <h3 id="uvo-sh-title" style="margin:2px 0 0;font-size:1.25rem;"></h3>
        </div>
        <button type="button" id="uvo-sh-close" style="background:rgba(255,255,255,.1);color:#fff;border:0;border-radius:999px;width:34px;height:34px;font-size:1rem;">✕</button>
      </div>
      <p id="uvo-sh-desc" style="color:#c8e6d2;font-size:.92rem;line-height:1.45;margin:12px 0 14px;"></p>
      <div id="uvo-sh-actions" style="display:flex;flex-wrap:wrap;gap:8px;"></div>
    `;
    document.body.appendChild(dlg);
    dlg.querySelector("#uvo-sh-close").addEventListener("click", () => dlg.close());
    return dlg;
  }

  function runAction(label, action) {
    if (action === "Open composer" || action === "Post Moment") {
      const m = document.getElementById("mdialog");
      const c = document.getElementById("composer");
      if (action === "Post Moment" && m && typeof m.showModal === "function") return m.showModal();
      if (c && typeof c.showModal === "function") return c.showModal();
    }
    if (action === "Load Moments" && typeof loadMoments === "function") {
      loadMoments();
    }
    if (action === "Refresh feed" && typeof loadPosts === "function") {
      loadPosts();
    }
    if (action === "Saved items" || action === "Saved collection") {
      const tabBtn = document.querySelector('nav [data-tab="saved"]');
      if (tabBtn) tabBtn.click();
    }
    if (action === "Open Profile") {
      const tabBtn = document.querySelector('nav [data-tab="profile"]');
      if (tabBtn) tabBtn.click();
    }
    if (action === "Open Connect") {
      const tabBtn = document.querySelector('nav [data-tab="connect"]');
      if (tabBtn) tabBtn.click();
    }
    const dlg = document.getElementById("uvo-shortcut-sheet");
    if (dlg && dlg.open) dlg.close();
  }

  document.addEventListener("click", (e) => {
    const btn = e.target.closest("#top .tool[data-soon]");
    if (!btn) return;
    const name = btn.dataset.soon;
    const info = META[name];
    if (!info) return;
    if (name === "Moments" && typeof loadMoments === "function") {
      loadMoments();
    }
    const dlg = ensureSheet();
    dlg.querySelector("#uvo-sh-tag").textContent = info.tag;
    dlg.querySelector("#uvo-sh-title").textContent = name;
    dlg.querySelector("#uvo-sh-desc").textContent = info.desc;
    const wrap = dlg.querySelector("#uvo-sh-actions");
    wrap.innerHTML = "";
    info.actions.forEach((act, idx) => {
      const b = document.createElement("button");
      b.type = "button";
      b.textContent = act;
      b.style.cssText = idx === 0
        ? "background:#18b84b;color:#04190c;font-weight:700;border:0;border-radius:12px;padding:10px 14px;"
        : "background:rgba(255,255,255,.08);color:#f3fff7;border:1px solid rgba(68,230,118,.35);border-radius:12px;padding:10px 14px;";
      b.addEventListener("click", () => runAction(name, act));
      wrap.appendChild(b);
    });
    if (typeof dlg.showModal === "function") dlg.showModal();
  }, true);
})();
