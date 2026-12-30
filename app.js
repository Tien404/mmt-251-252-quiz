(() => {
  "use strict";

  const STORAGE_KEY = "mmt_251_252_progress_v1";
  const THEME_KEY = "color-scheme";
  const KEYS = ["A", "B", "C", "D"];

  const TOPICS = [
    { id: "all", label: "All Topics" },
    { id: "intro_security", label: "Intro & Security" },
    { id: "application", label: "Application" },
    { id: "transport", label: "Transport" },
    { id: "network", label: "Network" },
    { id: "link_wireless", label: "Link & Wireless" },
  ];

  const ALL_QUESTIONS = Array.isArray(window.QUIZ_DATA) ? window.QUIZ_DATA : [];
  const BY_ID = new Map(ALL_QUESTIONS.map((q) => [q.id, q]));

  const state = {
    topic: "all",
    filter: "all",
    shuffled: false,
    order: ALL_QUESTIONS.map((q) => q.id),
    activeId: null,
    showingSummary: false,
    progress: {}, // { [id]: { selected: "A"|"B"|"C"|"D", submitted: boolean, isCorrect: boolean } }
  };

  // DOM refs
  const el = {
    metaScheme: document.querySelector('meta[name="color-scheme"]'),
    themeBtn: document.getElementById("theme-toggle-btn"),
    topicTabs: document.getElementById("topic-tabs"),
    filterBtns: Array.from(document.querySelectorAll("[data-filter]")),
    shuffleBtn: document.getElementById("shuffle-btn"),
    liveScore: document.getElementById("live-score"),
    progressLabel: document.getElementById("progress-label"),
    answeredLabel: document.getElementById("answered-label"),
    progressBar: document.getElementById("quiz-progress"),
    questionView: document.getElementById("question-view"),
    emptyView: document.getElementById("empty-view"),
    summaryView: document.getElementById("summary-view"),
    summaryToggleBtn: document.getElementById("summary-toggle-btn"),
    backToQuizBtn: document.getElementById("back-to-quiz-btn"),
    clearFilterBtn: document.getElementById("clear-filter-btn"),
    practiceWrongBtn: document.getElementById("practice-wrong-btn"),
    practiceUnansweredBtn: document.getElementById("practice-unanswered-btn"),
    qTopicBadge: document.getElementById("q-topic-badge"),
    qSemBadge: document.getElementById("q-sem-badge"),
    qRefLabel: document.getElementById("q-ref-label"),
    qForm: document.getElementById("question-form"),
    qStem: document.getElementById("q-stem"),
    qStatements: document.getElementById("q-statements"),
    qPostStem: document.getElementById("q-post-stem"),
    qOptions: document.getElementById("q-options"),
    prevBtn: document.getElementById("prev-btn"),
    nextBtn: document.getElementById("next-btn"),
    submitBtn: document.getElementById("submit-btn"),
    retryBtn: document.getElementById("retry-btn"),
    feedbackRegion: document.getElementById("feedback-region"),
    feedbackBanner: document.getElementById("feedback-banner"),
    explanationBody: document.getElementById("explanation-body"),
    sourceNoteBox: document.getElementById("source-note-box"),
    sourceNoteBody: document.getElementById("source-note-body"),
    navCount: document.getElementById("nav-count"),
    navGrid: document.getElementById("nav-grid"),
    summaryStats: document.getElementById("summary-stats"),
    summaryTbody: document.getElementById("summary-tbody"),
    resetOpenBtn: document.getElementById("reset-open-btn"),
    resetDialog: document.getElementById("reset-dialog"),
    resetTopicBtn: document.getElementById("reset-topic-btn"),
    resetAllBtn: document.getElementById("reset-all-btn"),
    resetCancelBtn: document.getElementById("reset-cancel-btn"),
  };

  function loadProgress() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === "object") {
          state.progress = parsed;
        }
      }
    } catch (_) {
      state.progress = {};
    }
  }

  function saveProgress() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.progress));
    } catch (_) {}
  }

  function renderMath(container) {
    if (typeof window.renderMathInElement === "function" && container) {
      window.renderMathInElement(container, {
        delimiters: [
          { left: "$$", right: "$$", display: true },
          { left: "\\[", right: "\\]", display: true },
          { left: "$", right: "$", display: false },
          { left: "\\(", right: "\\)", display: false },
        ],
        throwOnError: false,
      });
    }
  }

  function getFilteredQuestions() {
    const out = [];
    for (const id of state.order) {
      const q = BY_ID.get(id);
      if (!q) continue;
      if (state.topic !== "all" && q.topic !== state.topic) continue;
      const p = state.progress[q.id];
      if (state.filter === "HK252" && q.semester !== "HK252") continue;
      if (state.filter === "HK251" && q.semester !== "HK251") continue;
      if (state.filter === "unanswered" && p && p.submitted) continue;
      if (state.filter === "wrong" && (!p || !p.submitted || p.isCorrect)) continue;
      out.push(q);
    }
    return out;
  }

  function getTopicQuestions(topicId) {
    return topicId === "all"
      ? ALL_QUESTIONS
      : ALL_QUESTIONS.filter((q) => q.topic === topicId);
  }

  function shuffleArray(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  // Two-state color-scheme toggle (Modern Web Guidance)
  function initThemeToggle() {
    const mq = window.matchMedia("(prefers-color-scheme: dark)");

    el.themeBtn.addEventListener("click", () => {
      const currentMeta = el.metaScheme.content;
      const rendered =
        currentMeta === "dark" || currentMeta === "light"
          ? currentMeta
          : mq.matches
          ? "dark"
          : "light";
      const target = rendered === "dark" ? "light" : "dark";
      const systemScheme = mq.matches ? "dark" : "light";

      try {
        if (target === systemScheme) {
          localStorage.removeItem(THEME_KEY);
          el.metaScheme.content = "light dark";
        } else {
          localStorage.setItem(THEME_KEY, target);
          el.metaScheme.content = target;
        }
      } catch (_) {
        el.metaScheme.content = target === systemScheme ? "light dark" : target;
      }
    });

    window.addEventListener("storage", (e) => {
      if (e.key === THEME_KEY) {
        el.metaScheme.content =
          e.newValue === "light" || e.newValue === "dark" ? e.newValue : "light dark";
      }
    });
  }

  function renderTopicTabs() {
    el.topicTabs.innerHTML = "";
    for (const t of TOPICS) {
      const qs = getTopicQuestions(t.id);
      const answered = qs.filter((q) => state.progress[q.id]?.submitted).length;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "topic-tab";
      if (state.topic === t.id && !state.showingSummary) {
        btn.setAttribute("aria-current", "true");
      }
      btn.innerHTML = `<span>${t.label}</span><span class="tab-count">${answered}/${qs.length}</span>`;
      btn.addEventListener("click", () => {
        state.topic = t.id;
        state.showingSummary = false;
        const list = getFilteredQuestions();
        state.activeId = list[0]?.id ?? null;
        renderAll();
      });
      el.topicTabs.appendChild(btn);
    }
  }

  function renderToolbarAndProgress(list) {
    for (const btn of el.filterBtns) {
      btn.setAttribute("aria-pressed", String(btn.dataset.filter === state.filter));
    }
    el.shuffleBtn.setAttribute("aria-pressed", String(state.shuffled));

    const topicQs = getTopicQuestions(state.topic);
    const submittedCount = topicQs.filter((q) => state.progress[q.id]?.submitted).length;
    const correctCount = topicQs.filter(
      (q) => state.progress[q.id]?.submitted && state.progress[q.id]?.isCorrect
    ).length;

    el.liveScore.textContent = `${correctCount} / ${submittedCount} correct`;
    el.progressBar.max = Math.max(1, topicQs.length);
    el.progressBar.value = submittedCount;
    el.answeredLabel.textContent = `${submittedCount} of ${topicQs.length} answered`;

    if (list.length > 0 && state.activeId) {
      const idx = list.findIndex((q) => q.id === state.activeId);
      el.progressLabel.textContent = `Question ${idx + 1} of ${list.length}`;
    } else {
      el.progressLabel.textContent = "0 questions shown";
    }
  }

  function renderNavigator(list) {
    el.navCount.textContent = `${list.length}`;
    el.navGrid.innerHTML = "";
    list.forEach((q, idx) => {
      const p = state.progress[q.id];
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "nav-pill";
      if (p?.submitted) {
        btn.classList.add(p.isCorrect ? "is-correct" : "is-wrong");
      }
      if (!state.showingSummary && q.id === state.activeId) {
        btn.setAttribute("aria-current", "true");
      }
      btn.textContent = String(idx + 1);
      btn.setAttribute(
        "aria-label",
        `Go to question ${idx + 1} (${q.topicLabel} Q${q.num}${
          p?.submitted ? (p.isCorrect ? ", correct" : ", wrong") : ", unanswered"
        })`
      );
      btn.addEventListener("click", () => {
        state.activeId = q.id;
        state.showingSummary = false;
        renderAll();
        document.getElementById("quiz-heading").focus({ preventScroll: true });
      });
      el.navGrid.appendChild(btn);
    });
  }

  function renderQuestionCard(list) {
    if (state.showingSummary) {
      el.questionView.hidden = true;
      el.emptyView.hidden = true;
      el.summaryView.hidden = false;
      renderSummary();
      return;
    }

    el.summaryView.hidden = true;

    if (list.length === 0) {
      el.questionView.hidden = true;
      el.emptyView.hidden = false;
      return;
    }

    el.emptyView.hidden = true;
    el.questionView.hidden = false;

    let idx = list.findIndex((q) => q.id === state.activeId);
    if (idx === -1) {
      idx = 0;
      state.activeId = list[0].id;
    }
    const q = list[idx];
    const p = state.progress[q.id] || { selected: null, submitted: false, isCorrect: false };

    el.qTopicBadge.textContent = q.topicLabel;
    el.qSemBadge.textContent = q.semester || "HK251–252";
    el.qRefLabel.textContent = `${q.semester ? q.semester + " · " : ""}Source Q${q.num}`;

    el.qStem.innerHTML = q.stemHtml;

    if (Array.isArray(q.statements) && q.statements.length > 0) {
      el.qStatements.innerHTML = q.statements.map((s) => `<li>${s}</li>`).join("");
      el.qStatements.hidden = false;
    } else {
      el.qStatements.innerHTML = "";
      el.qStatements.hidden = true;
    }

    if (q.postStemHtml) {
      el.qPostStem.innerHTML = q.postStemHtml;
      el.qPostStem.hidden = false;
    } else {
      el.qPostStem.innerHTML = "";
      el.qPostStem.hidden = true;
    }

    el.qOptions.innerHTML = "";
    for (const key of KEYS) {
      const idAttr = `opt-${q.id}-${key}`;
      const label = document.createElement("label");
      label.className = "option";
      label.htmlFor = idAttr;

      const input = document.createElement("input");
      input.type = "radio";
      input.name = "quiz-option";
      input.id = idAttr;
      input.value = key;
      input.checked = p.selected === key;
      input.disabled = p.submitted;

      const keyBadge = document.createElement("span");
      keyBadge.className = "option-key";
      keyBadge.textContent = key;

      const textSpan = document.createElement("span");
      textSpan.className = "option-text";
      textSpan.innerHTML = q.options[key];

      const markSpan = document.createElement("span");
      markSpan.className = "option-mark";

      if (p.submitted) {
        label.classList.add("is-locked");
        if (key === q.answer) {
          label.classList.add("is-correct");
          markSpan.textContent = "✓ Correct";
        } else if (key === p.selected && key !== q.answer) {
          label.classList.add("is-wrong");
          markSpan.textContent = "✗ Your choice";
        }
      }

      input.addEventListener("change", () => {
        if (p.submitted) return;
        state.progress[q.id] = { selected: key, submitted: false, isCorrect: false };
        saveProgress();
        el.submitBtn.disabled = false;
      });

      label.append(input, keyBadge, textSpan, markSpan);
      el.qOptions.appendChild(label);
    }

    el.prevBtn.disabled = idx === 0;
    el.nextBtn.textContent = idx === list.length - 1 ? "Summary →" : "Next →";

    if (p.submitted) {
      el.submitBtn.hidden = true;
      el.retryBtn.hidden = false;
      showFeedback(q, p);
    } else {
      el.submitBtn.hidden = false;
      el.submitBtn.disabled = !p.selected;
      el.retryBtn.hidden = true;
      el.feedbackRegion.hidden = true;
    }

    renderMath(el.questionView);
  }

  function showFeedback(q, p) {
    el.feedbackRegion.hidden = false;
    el.feedbackBanner.className = "feedback-banner " + (p.isCorrect ? "ok" : "err");
    el.feedbackBanner.textContent = p.isCorrect
      ? `Correct! The answer is ${q.answer}.`
      : `Incorrect — you chose ${p.selected}. The correct answer is ${q.answer}.`;
    el.explanationBody.innerHTML = q.explanation || "<em>No explanation available.</em>";

    if (q.sourceNoteVi) {
      el.sourceNoteBody.innerHTML = q.sourceNoteVi;
      el.sourceNoteBox.hidden = false;
    } else {
      el.sourceNoteBody.innerHTML = "";
      el.sourceNoteBox.hidden = true;
    }
    renderMath(el.feedbackRegion);
  }

  function handleSubmit() {
    const list = getFilteredQuestions();
    const q = list.find((item) => item.id === state.activeId);
    if (!q) return;
    const p = state.progress[q.id];
    if (!p || !p.selected || p.submitted) return;

    p.submitted = true;
    p.isCorrect = p.selected === q.answer;
    state.progress[q.id] = p;
    saveProgress();
    renderAll();
  }

  function handleRetry() {
    if (!state.activeId) return;
    delete state.progress[state.activeId];
    saveProgress();
    renderAll();
  }

  function stepQuestion(delta) {
    const list = getFilteredQuestions();
    if (list.length === 0) return;
    const idx = list.findIndex((q) => q.id === state.activeId);
    const nextIdx = idx + delta;
    if (nextIdx >= 0 && nextIdx < list.length) {
      state.activeId = list[nextIdx].id;
      renderAll();
      document.getElementById("quiz-heading").focus({ preventScroll: true });
    } else if (delta > 0 && idx === list.length - 1) {
      state.showingSummary = true;
      renderAll();
    }
  }

  function renderSummary() {
    const total = ALL_QUESTIONS.length;
    const answered = ALL_QUESTIONS.filter((q) => state.progress[q.id]?.submitted).length;
    const correct = ALL_QUESTIONS.filter(
      (q) => state.progress[q.id]?.submitted && state.progress[q.id]?.isCorrect
    ).length;
    const wrong = answered - correct;
    const pct = answered > 0 ? Math.round((correct / answered) * 100) : 0;

    el.summaryStats.innerHTML = `
      <div class="stat-box"><span class="stat-val">${answered}/${total}</span><span class="stat-lbl">Answered</span></div>
      <div class="stat-box"><span class="stat-val">${correct}</span><span class="stat-lbl">Correct</span></div>
      <div class="stat-box"><span class="stat-val">${wrong}</span><span class="stat-lbl">Wrong</span></div>
      <div class="stat-box"><span class="stat-val">${pct}%</span><span class="stat-lbl">Accuracy</span></div>
    `;

    el.summaryTbody.innerHTML = "";
    for (const t of TOPICS.filter((x) => x.id !== "all")) {
      const qs = getTopicQuestions(t.id);
      const ans = qs.filter((q) => state.progress[q.id]?.submitted).length;
      const ok = qs.filter((q) => state.progress[q.id]?.submitted && state.progress[q.id]?.isCorrect).length;
      const wr = ans - ok;
      const acc = ans > 0 ? `${Math.round((ok / ans) * 100)}%` : "—";
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td><strong>${t.label}</strong></td>
        <td>${ans} / ${qs.length}</td>
        <td>${ok}</td>
        <td>${wr}</td>
        <td>${acc}</td>
      `;
      el.summaryTbody.appendChild(tr);
    }

    el.practiceWrongBtn.disabled = wrong === 0;
    el.practiceUnansweredBtn.disabled = answered === total;
  }

  function renderAll() {
    const list = getFilteredQuestions();
    renderTopicTabs();
    renderToolbarAndProgress(list);
    renderNavigator(list);
    renderQuestionCard(list);
  }

  function bindEvents() {
    el.qForm.addEventListener("submit", (e) => {
      e.preventDefault();
      handleSubmit();
    });

    el.retryBtn.addEventListener("click", handleRetry);
    el.prevBtn.addEventListener("click", () => stepQuestion(-1));
    el.nextBtn.addEventListener("click", () => stepQuestion(1));

    for (const btn of el.filterBtns) {
      btn.addEventListener("click", () => {
        state.filter = btn.dataset.filter;
        state.showingSummary = false;
        const list = getFilteredQuestions();
        state.activeId = list[0]?.id ?? null;
        renderAll();
      });
    }

    el.shuffleBtn.addEventListener("click", () => {
      state.shuffled = !state.shuffled;
      state.order = state.shuffled
        ? shuffleArray(ALL_QUESTIONS.map((q) => q.id))
        : ALL_QUESTIONS.map((q) => q.id);
      const list = getFilteredQuestions();
      state.activeId = list[0]?.id ?? null;
      renderAll();
    });

    el.clearFilterBtn.addEventListener("click", () => {
      state.filter = "all";
      const list = getFilteredQuestions();
      state.activeId = list[0]?.id ?? null;
      renderAll();
    });

    el.summaryToggleBtn.addEventListener("click", () => {
      state.showingSummary = !state.showingSummary;
      renderAll();
    });

    el.backToQuizBtn.addEventListener("click", () => {
      state.showingSummary = false;
      renderAll();
    });

    el.practiceWrongBtn.addEventListener("click", () => {
      state.topic = "all";
      state.filter = "wrong";
      state.showingSummary = false;
      const list = getFilteredQuestions();
      state.activeId = list[0]?.id ?? null;
      renderAll();
    });

    el.practiceUnansweredBtn.addEventListener("click", () => {
      state.topic = "all";
      state.filter = "unanswered";
      state.showingSummary = false;
      const list = getFilteredQuestions();
      state.activeId = list[0]?.id ?? null;
      renderAll();
    });

    // Reset modal dialog
    el.resetOpenBtn.addEventListener("click", () => {
      el.resetTopicBtn.hidden = state.topic === "all";
      el.resetDialog.showModal();
    });
    el.resetCancelBtn.addEventListener("click", () => el.resetDialog.close());
    el.resetTopicBtn.addEventListener("click", () => {
      for (const q of getTopicQuestions(state.topic)) {
        delete state.progress[q.id];
      }
      saveProgress();
      el.resetDialog.close();
      state.showingSummary = false;
      renderAll();
    });
    el.resetAllBtn.addEventListener("click", () => {
      state.progress = {};
      saveProgress();
      el.resetDialog.close();
      state.showingSummary = false;
      state.filter = "all";
      state.activeId = getFilteredQuestions()[0]?.id ?? null;
      renderAll();
    });

    // Keyboard shortcuts
    document.addEventListener("keydown", (e) => {
      if (el.resetDialog.open || state.showingSummary) return;
      const tag = e.target.tagName;
      if (tag === "TEXTAREA" || tag === "SELECT") return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;

      const list = getFilteredQuestions();
      const q = list.find((item) => item.id === state.activeId);
      if (!q) return;
      const p = state.progress[q.id];

      const upper = e.key.toUpperCase();
      const keyMap = { "1": "A", "2": "B", "3": "C", "4": "D", A: "A", B: "B", C: "C", D: "D" };

      if (keyMap[upper] && !p?.submitted) {
        const chosen = keyMap[upper];
        state.progress[q.id] = { selected: chosen, submitted: false, isCorrect: false };
        saveProgress();
        renderQuestionCard(list);
        return;
      }

      if (e.key === "Enter" && tag !== "BUTTON") {
        e.preventDefault();
        if (p?.submitted) {
          stepQuestion(1);
        } else if (p?.selected) {
          handleSubmit();
        }
        return;
      }

      if (e.key === "ArrowLeft") {
        e.preventDefault();
        stepQuestion(-1);
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        stepQuestion(1);
      }
    });
  }

  function init() {
    loadProgress();
    initThemeToggle();
    bindEvents();
    const list = getFilteredQuestions();
    state.activeId = list[0]?.id ?? null;
    renderAll();

    // Ensure KaTeX runs once deferred scripts finish
    if (document.readyState !== "complete") {
      window.addEventListener("load", () => renderMath(document.getElementById("quiz-main")), {
        once: true,
      });
    }
  }

  init();
})();
