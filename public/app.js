import { TASK1_TOPICS } from "./data/task1.js";
import { TASK2_TOPICS } from "./data/task2.js";
import { DIAGRAMS } from "./data/diagrams.js";

const ALL_TOPICS = [...TASK1_TOPICS, ...TASK2_TOPICS];
const BAND_OPTIONS = ["4.0", "4.5", "5.0", "5.5", "6.0", "6.5", "7.0", "7.5", "8.0", "8.5", "9.0"];

const state = {
  mainView: "learn", // "learn" | "tutor"
  selectedTopicId: "process",
  activeLearnTab: "theory", // "theory" | "practice"
  selectedExerciseIndex: 0,
  studentName: localStorage.getItem("gw_student_name") || "",
  tutorPin: sessionStorage.getItem("gw_tutor_pin") || "",
  tutorAuthenticated: false,
  submissions: [],
  tutorFilters: {
    student: "",
    type: "all",
    status: "all",
  },
  selectedSubmissionId: null,
  studentModalFilter: "",
};

const els = {
  navLearnBtn: document.getElementById("nav-learn-btn"),
  navTutorBtn: document.getElementById("nav-tutor-btn"),
  pendingBadge: document.getElementById("pending-badge"),
  learnView: document.getElementById("learn-view"),
  tutorView: document.getElementById("tutor-view"),
  task1NavList: document.getElementById("task1-nav-list"),
  task2NavList: document.getElementById("task2-nav-list"),
  topicHeaderCard: document.getElementById("topic-header-card"),
  tabTheoryBtn: document.getElementById("tab-theory-btn"),
  tabPracticeBtn: document.getElementById("tab-practice-btn"),
  tabTheoryPanel: document.getElementById("tab-theory-panel"),
  tabPracticePanel: document.getElementById("tab-practice-panel"),
  openGradedModalBtn: document.getElementById("open-graded-modal-btn"),
  gradedModal: document.getElementById("graded-modal"),
  closeGradedModalBtn: document.getElementById("close-graded-modal-btn"),
  gradedModalBody: document.getElementById("graded-modal-body"),
  pinModal: document.getElementById("pin-modal"),
  closePinModalBtn: document.getElementById("close-pin-modal-btn"),
  cancelPinModalBtn: document.getElementById("cancel-pin-modal-btn"),
  changePinForm: document.getElementById("change-pin-form"),
  newPinInput: document.getElementById("new-pin-input"),
  toastContainer: document.getElementById("toast-container"),
};

function escapeHtml(str) {
  return String(str ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function showToast(message, isError = false) {
  const toast = document.createElement("div");
  toast.className = `toast${isError ? " error" : ""}`;
  toast.textContent = message;
  els.toastContainer.appendChild(toast);
  setTimeout(() => toast.remove(), 3200);
}

function countWords(text) {
  const trimmed = String(text || "").trim();
  if (!trimmed) return 0;
  return trimmed.split(/\s+/).filter(Boolean).length;
}

function computeIeltsOverall(scores) {
  const valid = scores.map(Number).filter((n) => !Number.isNaN(n) && n > 0);
  if (!valid.length) return null;
  const avg = valid.reduce((a, b) => a + b, 0) / valid.length;
  return (Math.floor(avg * 2 + 0.5) / 2).toFixed(1);
}

function formatDateTime(isoStr) {
  if (!isoStr) return "—";
  try {
    return new Date(isoStr).toLocaleString("vi-VN", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  } catch {
    return isoStr;
  }
}

function getSelectedTopic() {
  return ALL_TOPICS.find((t) => t.id === state.selectedTopicId) || TASK1_TOPICS[0];
}

function getDraftKey(exerciseId) {
  return `gw_draft_${exerciseId}`;
}

function loadDraft(exerciseId) {
  try {
    const raw = localStorage.getItem(getDraftKey(exerciseId));
    return raw ? JSON.parse(raw) : { guided: {}, essay: "" };
  } catch {
    return { guided: {}, essay: "" };
  }
}

function saveDraft(exerciseId, draft) {
  try {
    localStorage.setItem(getDraftKey(exerciseId), JSON.stringify(draft));
  } catch {
    // ignore storage quota errors
  }
}

function clearDraft(exerciseId) {
  localStorage.removeItem(getDraftKey(exerciseId));
}

async function apiRequest(url, options = {}) {
  const headers = { ...(options.headers || {}) };
  if (options.body && !headers["Content-Type"]) {
    headers["Content-Type"] = "application/json";
  }
  const resp = await fetch(url, { ...options, headers });
  const data = await resp.json().catch(() => ({}));
  if (!resp.ok) {
    const err = new Error(data.error || `HTTP ${resp.status}`);
    err.status = resp.status;
    throw err;
  }
  return data;
}

async function refreshPendingCount() {
  try {
    const data = await apiRequest("/api/submissions?status=pending");
    const count = (data.submissions || []).length;
    els.pendingBadge.textContent = String(count);
    els.pendingBadge.classList.toggle("hidden", count === 0);
  } catch {
    // silent
  }
}

// ======================================================
// RENDER SIDEBAR & TOPIC HEADER
// ======================================================

function renderSidebar() {
  const renderList = (topics, container) => {
    container.innerHTML = topics
      .map(
        (topic) => `
        <button
          type="button"
          class="topic-btn ${topic.id === state.selectedTopicId ? "active" : ""}"
          data-topic-id="${escapeHtml(topic.id)}"
        >
          <span>${escapeHtml(topic.shortTitle)}</span>
          <span class="topic-tag">${escapeHtml(topic.badge)}</span>
        </button>
      `
      )
      .join("");

    container.querySelectorAll(".topic-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.selectedTopicId = btn.dataset.topicId;
        state.selectedExerciseIndex = 0;
        renderLearningWorkspace();
      });
    });
  };

  renderList(TASK1_TOPICS, els.task1NavList);
  renderList(TASK2_TOPICS, els.task2NavList);
}

function renderTopicHeader(topic) {
  els.topicHeaderCard.innerHTML = `
    <div class="topic-kicker">IELTS Writing ${escapeHtml(topic.taskPart)} • ${escapeHtml(topic.badge)}</div>
    <h1 class="topic-title">${escapeHtml(topic.title)}</h1>
    <p class="topic-subtitle">${escapeHtml(topic.subtitle)}</p>
    <p class="topic-summary">${escapeHtml(topic.summary)}</p>
  `;
}

// ======================================================
// RENDER TAB 1: THEORY & PHRASE SHEETS
// ======================================================

function renderStandardTheorySection({
  tag,
  title,
  themeClass = "",
  badgeClass = "badge-green",
  goldenTips,
  steps,
  phraseBank,
}) {
  const tipsHtml = goldenTips
    .map(
      (tip, i) => `
      <div class="tip-item">
        <span class="tip-num">${i + 1}</span>
        <span>${escapeHtml(tip)}</span>
      </div>
    `
    )
    .join("");

  const stepsHtml = steps
    .map(
      (s) => `
      <div class="step-box">
        <div class="step-box-title">${escapeHtml(s.step)}</div>
        <p class="step-box-vi">${escapeHtml(s.vi)}</p>
        <div class="formula-chip">${escapeHtml(s.formula)}</div>
      </div>
    `
    )
    .join("");

  const phrasesHtml = phraseBank
    .map(
      (p) => `
      <tr>
        <td><strong>${escapeHtml(p.step)}</strong></td>
        <td>
          <div class="phrase-cell">
            <span class="phrase-en">${escapeHtml(p.phrase)}</span>
            <button type="button" class="copy-btn" data-copy="${escapeHtml(p.phrase)}">Chép</button>
          </div>
        </td>
        <td>${escapeHtml(p.meaning)}</td>
        <td><em>${escapeHtml(p.example)}</em></td>
      </tr>
    `
    )
    .join("");

  return `
    <article class="card ${themeClass}">
      <div class="section-header-row">
        <div>
          <span class="section-badge ${badgeClass}">${escapeHtml(tag)}</span>
          <h2 class="card-title">${escapeHtml(title)}</h2>
        </div>
      </div>

      <h3 class="sub-heading">💡 Mẹo cốt lõi đạt Band 6.5–7.5</h3>
      <div class="tips-grid">${tipsHtml}</div>

      <h3 class="sub-heading">🪜 Công thức 4 bước làm bài</h3>
      <div class="steps-grid">${stepsHtml}</div>

      <h3 class="sub-heading">📋 Bảng cụm từ tham khảo theo từng bước</h3>
      <div class="table-wrap">
        <table class="sheet-table">
          <thead>
            <tr>
              <th>Bước</th>
              <th>Cụm từ / Cấu trúc ăn điểm</th>
              <th>Nghĩa tiếng Việt</th>
              <th>Ví dụ áp dụng</th>
            </tr>
          </thead>
          <tbody>${phrasesHtml}</tbody>
        </table>
      </div>
    </article>
  `;
}

function renderTheoryTab(topic) {
  let html = "";

  if (topic.isDualProcess) {
    const compRows = topic.comparisonTable.rows
      .map(
        (r) => `
        <tr>
          <td><strong>${escapeHtml(r.aspect)}</strong></td>
          <td>${escapeHtml(r.manmade)}</td>
          <td>${escapeHtml(r.natural)}</td>
        </tr>
      `
      )
      .join("");

    html += `
      <article class="card">
        <div class="section-header-row">
          <div>
            <span class="section-badge badge-green">TỔNG QUAN PHÂN BIỆT 2 DẠNG PROCESS</span>
            <h2 class="card-title">${escapeHtml(topic.comparisonTable.title)}</h2>
          </div>
        </div>
        <div class="table-wrap">
          <table class="sheet-table">
            <thead>
              <tr>
                <th>Tiêu chí</th>
                <th>Man-made (Nhân tạo / Sản xuất)</th>
                <th>Natural (Tự nhiên / Vòng đời)</th>
              </tr>
            </thead>
            <tbody>${compRows}</tbody>
          </table>
        </div>
      </article>
    `;

    for (const sec of topic.processSections) {
      const themeClass = sec.theme === "amber" ? "card-amber" : "card-blue";
      const badgeClass = sec.theme === "amber" ? "badge-amber" : "badge-blue";
      html += renderStandardTheorySection({
        tag: sec.tag,
        title: sec.title,
        themeClass,
        badgeClass,
        goldenTips: sec.goldenTips,
        steps: sec.steps,
        phraseBank: sec.phraseBank,
      });
    }
  } else {
    html += renderStandardTheorySection({
      tag: `${topic.taskPart.toUpperCase()} • ${topic.badge.toUpperCase()}`,
      title: `Lý thuyết & Công thức: ${topic.title}`,
      themeClass: "",
      badgeClass: "badge-green",
      goldenTips: topic.goldenTips,
      steps: topic.steps,
      phraseBank: topic.phraseBank,
    });
  }

  els.tabTheoryPanel.innerHTML = html;

  els.tabTheoryPanel.querySelectorAll(".copy-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const text = btn.dataset.copy || "";
      try {
        await navigator.clipboard.writeText(text);
        showToast("Đã chép cụm từ vào khay nhớ tạm!");
      } catch {
        showToast("Không thể truy cập clipboard trên trình duyệt này.", true);
      }
    });
  });
}

// ======================================================
// RENDER TAB 2: APPLIED EXERCISE
// ======================================================

function renderPracticeTab(topic) {
  const exercises = topic.exercises || [];
  const exIndex = Math.min(state.selectedExerciseIndex, exercises.length - 1);
  const exercise = exercises[exIndex];
  const draft = loadDraft(exercise.id);

  let switcherHtml = "";
  if (exercises.length > 1) {
    switcherHtml = `
      <div class="exercise-switcher">
        ${exercises
          .map((ex, idx) => {
            const activeCls =
              idx === exIndex ? (ex.theme === "blue" ? "active-blue" : "active-amber") : "";
            return `
              <button type="button" class="ex-switch-btn ${activeCls}" data-ex-idx="${idx}">
                ${escapeHtml(ex.toggleLabel || ex.title)}
              </button>
            `;
          })
          .join("")}
      </div>
    `;
  }

  const diagramSvg = exercise.diagramKey && DIAGRAMS[exercise.diagramKey]
    ? `<div class="diagram-frame">${DIAGRAMS[exercise.diagramKey]}</div>`
    : "";

  const guidedStepsHtml = exercise.guidedSteps
    .map((step, idx) => {
      const savedVal = draft.guided?.[step.id] || "";
      return `
        <div class="guided-step-card">
          <div class="guided-step-head">
            <span class="guided-step-title">${escapeHtml(step.title)}</span>
            <button type="button" class="btn btn-secondary btn-xs toggle-hint-btn" data-hint-idx="${idx}">
              💡 Xem gợi ý
            </button>
          </div>
          <p class="guided-step-desc">${escapeHtml(step.instruction)}</p>
          <div id="hint-box-${idx}" class="hint-box hidden">
            <strong>Gợi ý Band 7.5:</strong> ${escapeHtml(step.hint)}
          </div>
          <textarea
            class="textarea-field guided-input"
            rows="2"
            data-step-id="${escapeHtml(step.id)}"
            placeholder="${escapeHtml(step.placeholder)}"
          >${escapeHtml(savedVal)}</textarea>
        </div>
      `;
    })
    .join("");

  const initialWords = countWords(draft.essay || "");
  const metTarget = initialWords >= exercise.targetWords;

  els.tabPracticePanel.innerHTML = `
    ${switcherHtml}

    <article class="card">
      <div class="section-header-row">
        <div>
          <span class="section-badge badge-green">ĐỀ BÀI VẬN DỤNG LỚN</span>
          <h2 class="card-title">${escapeHtml(exercise.title)}</h2>
        </div>
        <span class="section-badge badge-gold">Mục tiêu: ≥ ${exercise.targetWords} từ</span>
      </div>

      <div class="prompt-box">${escapeHtml(exercise.prompt)}</div>
      ${diagramSvg}
    </article>

    <article class="card">
      <div class="section-header-row">
        <div>
          <span class="section-badge badge-green">PHẦN 1 • LUYỆN TỪNG BƯỚC THEO CÔNG THỨC</span>
          <h2 class="card-title">Lập khung câu trước khi viết bài hoàn chỉnh</h2>
        </div>
        <button id="assemble-draft-btn" type="button" class="btn btn-outline-green btn-sm">
          ⬇️ Ghép các bước xuống bài viết
        </button>
      </div>
      <div class="stack-md">${guidedStepsHtml}</div>
    </article>

    <article class="card">
      <div class="essay-toolbar">
        <div>
          <span class="section-badge badge-green">PHẦN 2 • BÀI VIẾT HOÀN CHỈNH</span>
          <h2 class="card-title">Viết bài và nộp cho gia sư chấm</h2>
        </div>
        <span id="word-counter-pill" class="word-counter ${metTarget ? "met" : ""}">
          ${initialWords} / ${exercise.targetWords}+ từ ${metTarget ? "✓" : ""}
        </span>
      </div>

      <textarea
        id="full-essay-input"
        class="textarea-field"
        rows="11"
        placeholder="Viết bài hoàn chỉnh của bạn tại đây (hoặc bấm 'Ghép các bước xuống bài viết' rồi chỉnh sửa lại cho mượt)..."
      >${escapeHtml(draft.essay || "")}</textarea>

      <div class="submit-bar">
        <div class="student-name-wrap">
          <label class="field-label">
            Tên học sinh (để gia sư lưu &amp; trả bài)
            <input
              id="student-name-input"
              class="input-field"
              type="text"
              placeholder="Ví dụ: Minh Anh"
              value="${escapeHtml(state.studentName)}"
            />
          </label>
        </div>

        <div class="row-end">
          <button id="toggle-model-btn" type="button" class="btn btn-secondary">
            👁️ Xem bài mẫu Band 7.5
          </button>
          <button id="submit-essay-btn" type="button" class="btn btn-primary">
            🚀 Nộp bài lên hệ thống
          </button>
        </div>
      </div>

      <div id="model-answer-box" class="model-answer-box hidden">${escapeHtml(exercise.modelAnswer)}</div>
    </article>
  `;

  // Bind exercise switcher (for Process Man-made / Natural)
  els.tabPracticePanel.querySelectorAll(".ex-switch-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.selectedExerciseIndex = Number(btn.dataset.exIdx);
      renderPracticeTab(topic);
    });
  });

  // Toggle guided step hints
  els.tabPracticePanel.querySelectorAll(".toggle-hint-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = btn.dataset.hintIdx;
      const box = document.getElementById(`hint-box-${idx}`);
      const isHidden = box.classList.toggle("hidden");
      btn.textContent = isHidden ? "💡 Xem gợi ý" : "🙈 Ẩn gợi ý";
    });
  });

  // Guided inputs auto-save
  const guidedInputs = els.tabPracticePanel.querySelectorAll(".guided-input");
  guidedInputs.forEach((textarea) => {
    textarea.addEventListener("input", () => {
      const current = loadDraft(exercise.id);
      current.guided = current.guided || {};
      current.guided[textarea.dataset.stepId] = textarea.value;
      saveDraft(exercise.id, current);
    });
  });

  // Assemble guided answers down into full essay box
  const fullEssayInput = document.getElementById("full-essay-input");
  const wordCounterPill = document.getElementById("word-counter-pill");

  const updateWordCounter = () => {
    const wc = countWords(fullEssayInput.value);
    const met = wc >= exercise.targetWords;
    wordCounterPill.textContent = `${wc} / ${exercise.targetWords}+ từ ${met ? "✓" : ""}`;
    wordCounterPill.classList.toggle("met", met);
  };

  document.getElementById("assemble-draft-btn").addEventListener("click", () => {
    const parts = Array.from(guidedInputs)
      .map((el) => el.value.trim())
      .filter(Boolean);
    if (!parts.length) {
      showToast("Hãy viết ít nhất 1 bước ở Phần 1 trước khi ghép.", true);
      return;
    }
    fullEssayInput.value = parts.join("\n\n");
    const current = loadDraft(exercise.id);
    current.essay = fullEssayInput.value;
    saveDraft(exercise.id, current);
    updateWordCounter();
    showToast("Đã ghép các bước vào khung bài viết!");
  });

  fullEssayInput.addEventListener("input", () => {
    const current = loadDraft(exercise.id);
    current.essay = fullEssayInput.value;
    saveDraft(exercise.id, current);
    updateWordCounter();
  });

  // Student name persistence
  const studentNameInput = document.getElementById("student-name-input");
  studentNameInput.addEventListener("input", () => {
    state.studentName = studentNameInput.value;
    localStorage.setItem("gw_student_name", state.studentName);
  });

  // Toggle Model Answer
  const toggleModelBtn = document.getElementById("toggle-model-btn");
  const modelAnswerBox = document.getElementById("model-answer-box");
  toggleModelBtn.addEventListener("click", () => {
    const hidden = modelAnswerBox.classList.toggle("hidden");
    toggleModelBtn.textContent = hidden ? "👁️ Xem bài mẫu Band 7.5" : "🙈 Ẩn bài mẫu";
  });

  // Submit Essay
  const submitBtn = document.getElementById("submit-essay-btn");
  submitBtn.addEventListener("click", async () => {
    const studentName = studentNameInput.value.trim();
    const essayText = fullEssayInput.value.trim();

    if (!studentName) {
      showToast("Vui lòng nhập Tên học sinh trước khi nộp.", true);
      studentNameInput.focus();
      return;
    }
    if (!essayText) {
      showToast("Vui lòng viết bài ở Phần 2 trước khi nộp.", true);
      fullEssayInput.focus();
      return;
    }

    const guidedAnswers = exercise.guidedSteps.map((step) => {
      const inputEl = els.tabPracticePanel.querySelector(
        `.guided-input[data-step-id="${step.id}"]`
      );
      return {
        stepTitle: step.title,
        answer: inputEl ? inputEl.value.trim() : "",
      };
    });

    submitBtn.disabled = true;
    submitBtn.textContent = "Đang nộp...";

    try {
      await apiRequest("/api/submissions", {
        method: "POST",
        body: JSON.stringify({
          student_name: studentName,
          writing_type_id: exercise.id,
          writing_type_label: exercise.writingTypeLabel,
          task_part: topic.taskPart,
          exercise_title: exercise.title,
          guided_answers: guidedAnswers,
          essay_text: essayText,
        }),
      });
      clearDraft(exercise.id);
      fullEssayInput.value = "";
      guidedInputs.forEach((el) => {
        el.value = "";
      });
      updateWordCounter();
      await refreshPendingCount();
      showToast("Nộp bài thành công! Gia sư có thể chữa ngay trong mục Chữa bài.");
    } catch (err) {
      showToast(`Lỗi khi nộp bài: ${err.message}`, true);
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = "🚀 Nộp bài lên hệ thống";
    }
  });
}

function renderLearningWorkspace() {
  const topic = getSelectedTopic();
  renderSidebar();
  renderTopicHeader(topic);
  renderTheoryTab(topic);
  renderPracticeTab(topic);

  const isTheory = state.activeLearnTab === "theory";
  els.tabTheoryBtn.classList.toggle("active", isTheory);
  els.tabPracticeBtn.classList.toggle("active", !isTheory);
  els.tabTheoryBtn.setAttribute("aria-selected", String(isTheory));
  els.tabPracticeBtn.setAttribute("aria-selected", String(!isTheory));
  els.tabTheoryPanel.classList.toggle("hidden", !isTheory);
  els.tabPracticePanel.classList.toggle("hidden", isTheory);
}

// ======================================================
// STUDENT GRADED FEEDBACK MODAL
// ======================================================

async function openGradedModal() {
  state.studentModalFilter = (state.studentName || "").trim();
  els.gradedModal.classList.remove("hidden");
  await renderGradedModalContent();
}

function closeGradedModal() {
  els.gradedModal.classList.add("hidden");
}

async function renderGradedModalContent() {
  els.gradedModalBody.innerHTML = `<p>Đang tải danh sách bài đã nộp...</p>`;
  try {
    const qs = state.studentModalFilter
      ? `?student=${encodeURIComponent(state.studentModalFilter)}`
      : "";
    const data = await apiRequest(`/api/submissions${qs}`);
    const list = data.submissions || [];

    const cardsHtml = list.length
      ? list
          .map((sub) => {
            const isGraded = sub.status === "graded";
            const statusText = isGraded
              ? `Đã chữa • Band ${sub.score_overall ?? "—"}`
              : "Chờ gia sư chữa";

            const criteriaHtml = isGraded
              ? `
                <div class="tips-grid" style="margin-top: 8px;">
                  <div class="tip-item"><strong>TA/TR:</strong> ${escapeHtml(sub.score_ta ?? "—")}</div>
                  <div class="tip-item"><strong>CC:</strong> ${escapeHtml(sub.score_cc ?? "—")}</div>
                  <div class="tip-item"><strong>LR:</strong> ${escapeHtml(sub.score_lr ?? "—")}</div>
                  <div class="tip-item"><strong>GRA:</strong> ${escapeHtml(sub.score_gra ?? "—")}</div>
                </div>
                <div style="margin-top: 10px;">
                  <strong>Nhận xét của gia sư:</strong>
                  <div class="essay-readonly" style="margin-top:4px; background:#fff9db; border-color:#f0d46a;">${escapeHtml(
                    sub.tutor_feedback || "(Chưa có nhận xét chữ)"
                  )}</div>
                </div>
              `
              : "";

            return `
              <div class="card" style="padding: 16px;">
                <div class="row-between">
                  <div>
                    <strong>${escapeHtml(sub.student_name)}</strong> — ${escapeHtml(sub.writing_type_label)}
                    <div class="sub-meta">${escapeHtml(sub.exercise_title)} • ${sub.word_count} từ • ${formatDateTime(sub.created_at)}</div>
                  </div>
                  <span class="status-pill ${isGraded ? "status-graded" : "status-pending"}">
                    ${escapeHtml(statusText)}
                  </span>
                </div>

                ${criteriaHtml}

                <details style="margin-top: 10px;">
                  <summary style="cursor:pointer; font-weight:700; color:var(--green-dark);">
                    Xem bài làm &amp; Bản sửa mẫu
                  </summary>
                  <div class="compare-grid" style="margin-top: 10px;">
                    <div>
                      <div class="field-label" style="margin-bottom:4px;">Bài học sinh viết</div>
                      <div class="essay-readonly">${escapeHtml(sub.essay_text)}</div>
                    </div>
                    <div>
                      <div class="field-label" style="margin-bottom:4px;">Bản sửa mẫu từ gia sư</div>
                      <div class="essay-readonly">${escapeHtml(
                        sub.corrected_essay || "Gia sư chưa cập nhật bản sửa mẫu."
                      )}</div>
                    </div>
                  </div>
                </details>
              </div>
            `;
          })
          .join("")
      : `<div class="card"><p style="margin:0;">Chưa tìm thấy bài nộp nào phù hợp.</p></div>`;

    els.gradedModalBody.innerHTML = `
      <div class="stack-md">
        <div class="row-between">
          <input
            id="modal-student-filter"
            class="input-field"
            style="max-width: 320px;"
            type="text"
            placeholder="Lọc theo tên học sinh..."
            value="${escapeHtml(state.studentModalFilter)}"
          />
          <button id="modal-filter-btn" type="button" class="btn btn-primary btn-sm">Tìm bài</button>
        </div>
        ${cardsHtml}
      </div>
    `;

    const filterInput = document.getElementById("modal-student-filter");
    const runFilter = () => {
      state.studentModalFilter = filterInput.value.trim();
      renderGradedModalContent();
    };
    document.getElementById("modal-filter-btn").addEventListener("click", runFilter);
    filterInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") runFilter();
    });
  } catch (err) {
    els.gradedModalBody.innerHTML = `<p style="color:var(--danger);">Lỗi tải dữ liệu: ${escapeHtml(err.message)}</p>`;
  }
}

// ======================================================
// TUTOR GRADING DASHBOARD
// ======================================================

async function verifyTutorPin(pin) {
  const data = await apiRequest("/api/auth/verify", {
    method: "POST",
    body: JSON.stringify({ pin }),
  });
  return Boolean(data.valid);
}

async function fetchSubmissionsForTutor() {
  const params = new URLSearchParams();
  if (state.tutorFilters.student.trim()) {
    params.set("student", state.tutorFilters.student.trim());
  }
  if (state.tutorFilters.type !== "all") {
    params.set("type", state.tutorFilters.type);
  }
  if (state.tutorFilters.status !== "all") {
    params.set("status", state.tutorFilters.status);
  }
  const qs = params.toString() ? `?${params.toString()}` : "";
  const data = await apiRequest(`/api/submissions${qs}`);
  state.submissions = data.submissions || [];
  if (
    !state.submissions.some((s) => s.id === state.selectedSubmissionId)
  ) {
    state.selectedSubmissionId = state.submissions[0]?.id ?? null;
  }
}

function renderTutorPinGate() {
  els.tutorView.innerHTML = `
    <div class="pin-gate-card">
      <span class="section-badge badge-green">KHU VỰC GIA SƯ 1-1</span>
      <h2 style="margin: 10px 0 6px; color: var(--green-text);">Nhập mã PIN để chữa bài</h2>
      <p style="margin: 0 0 18px; font-size: 0.9rem; color: var(--muted);">
        Bảo vệ khu vực chấm điểm khỏi học sinh bấm nhầm. Mã PIN mặc định: <strong>1234</strong>
      </p>
      <form id="tutor-pin-form" class="stack-md">
        <input
          id="tutor-pin-input"
          class="input-field"
          type="password"
          inputmode="numeric"
          placeholder="Nhập mã PIN..."
          required
          style="text-align:center; font-size:1.1rem; letter-spacing: 0.2em;"
        />
        <button type="submit" class="btn btn-primary">🔓 Mở khóa Chữa bài</button>
      </form>
    </div>
  `;

  const pinInput = document.getElementById("tutor-pin-input");
  pinInput.focus();
  document.getElementById("tutor-pin-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const pin = pinInput.value.trim();
    try {
      const ok = await verifyTutorPin(pin);
      if (!ok) {
        showToast("Mã PIN không đúng!", true);
        pinInput.select();
        return;
      }
      state.tutorPin = pin;
      state.tutorAuthenticated = true;
      sessionStorage.setItem("gw_tutor_pin", pin);
      await fetchSubmissionsForTutor();
      renderTutorView();
      showToast("Đã mở khóa khu vực gia sư.");
    } catch (err) {
      showToast(`Lỗi xác thực: ${err.message}`, true);
    }
  });
}

function getAllWritingTypeOptions() {
  const opts = [];
  for (const t of ALL_TOPICS) {
    for (const ex of t.exercises || []) {
      opts.push({ id: ex.id, label: ex.writingTypeLabel });
    }
  }
  return opts;
}

function renderTutorDashboard() {
  const total = state.submissions.length;
  const pendingCount = state.submissions.filter((s) => s.status === "pending").length;
  const gradedCount = state.submissions.filter((s) => s.status === "graded").length;

  const selectedSub = state.submissions.find((s) => s.id === state.selectedSubmissionId) || null;
  const typeOptions = getAllWritingTypeOptions()
    .map(
      (opt) =>
        `<option value="${escapeHtml(opt.id)}" ${
          state.tutorFilters.type === opt.id ? "selected" : ""
        }>${escapeHtml(opt.label)}</option>`
    )
    .join("");

  const listHtml = state.submissions.length
    ? state.submissions
        .map((sub) => {
          const isGraded = sub.status === "graded";
          return `
            <button
              type="button"
              class="submission-item ${sub.id === state.selectedSubmissionId ? "active" : ""}"
              data-sub-id="${sub.id}"
            >
              <div class="sub-item-top">
                <span class="sub-student">${escapeHtml(sub.student_name)}</span>
                <span class="status-pill ${isGraded ? "status-graded" : "status-pending"}">
                  ${isGraded ? `Band ${escapeHtml(sub.score_overall ?? "—")}` : "Chờ chữa"}
                </span>
              </div>
              <div class="sub-meta">${escapeHtml(sub.writing_type_label)}</div>
              <div class="sub-meta">${sub.word_count} từ • ${formatDateTime(sub.created_at)}</div>
            </button>
          `;
        })
        .join("")
    : `<div class="card"><p style="margin:0; color:var(--muted);">Chưa có bài nộp nào khớp bộ lọc.</p></div>`;

  const renderBandSelect = (id, label, currentVal) => `
    <label class="field-label">
      ${escapeHtml(label)}
      <select id="${id}" class="select-field band-select">
        <option value="">--</option>
        ${BAND_OPTIONS.map(
          (b) =>
            `<option value="${b}" ${
              currentVal !== null && Number(currentVal).toFixed(1) === b ? "selected" : ""
            }>${b}</option>`
        ).join("")}
      </select>
    </label>
  `;

  let detailHtml = `
    <div class="card">
      <p style="margin:0; color:var(--muted);">Chọn một bài nộp bên trái để xem chi tiết, chấm Band và viết nhận xét.</p>
    </div>
  `;

  if (selectedSub) {
    const guidedHtml = (selectedSub.guided_answers || [])
      .filter((g) => g.answer)
      .map(
        (g) => `
        <div style="margin-bottom:8px;">
          <div style="font-size:0.82rem; font-weight:700; color:var(--green-dark);">${escapeHtml(g.stepTitle)}</div>
          <div class="essay-readonly">${escapeHtml(g.answer)}</div>
        </div>
      `
      )
      .join("");

    detailHtml = `
      <div class="card stack-md">
        <div class="row-between">
          <div>
            <span class="section-badge ${selectedSub.status === "graded" ? "badge-green" : "badge-amber"}">
              ${selectedSub.status === "graded" ? "ĐÃ CHỮA" : "CHỜ CHỮA"}
            </span>
            <h2 class="card-title" style="margin-top:6px;">
              ${escapeHtml(selectedSub.student_name)} — ${escapeHtml(selectedSub.exercise_title)}
            </h2>
            <div class="sub-meta">
              ${escapeHtml(selectedSub.writing_type_label)} • ${selectedSub.word_count} từ • Nộp lúc ${formatDateTime(selectedSub.created_at)}
            </div>
          </div>
          <button id="delete-sub-btn" type="button" class="btn btn-danger btn-xs">🗑️ Xóa bài</button>
        </div>

        ${
          guidedHtml
            ? `<details><summary style="cursor:pointer; font-weight:700; color:var(--green-dark);">Xem phần lập khung từng bước của học sinh</summary><div style="margin-top:10px;">${guidedHtml}</div></details>`
            : ""
        }

        <div>
          <div class="field-label" style="margin-bottom:6px;">Bài viết của học sinh</div>
          <div id="student-essay-readonly" class="essay-readonly">${escapeHtml(selectedSub.essay_text)}</div>
        </div>

        <div class="scores-grid">
          ${renderBandSelect("score-ta", selectedSub.task_part === "Task 1" ? "TA (Task Ach.)" : "TR (Task Resp.)", selectedSub.score_ta)}
          ${renderBandSelect("score-cc", "CC (Coherence)", selectedSub.score_cc)}
          ${renderBandSelect("score-lr", "LR (Lexical)", selectedSub.score_lr)}
          ${renderBandSelect("score-gra", "GRA (Grammar)", selectedSub.score_gra)}
          <div class="overall-box">
            <div class="overall-box-label">OVERALL</div>
            <div id="overall-preview" class="overall-box-val">${escapeHtml(selectedSub.score_overall ?? "—")}</div>
          </div>
        </div>

        <label class="field-label">
          Nhận xét của gia sư (điểm mạnh, lỗi ngữ pháp/từ vựng cần sửa)
          <textarea id="tutor-feedback-input" class="textarea-field" rows="4" placeholder="Nhập nhận xét chi tiết cho học sinh...">${escapeHtml(
            selectedSub.tutor_feedback || ""
          )}</textarea>
        </label>

        <div>
          <div class="row-between" style="margin-bottom:6px;">
            <span class="field-label">Phiên bản sửa mẫu (Corrected Version)</span>
            <button id="copy-student-essay-btn" type="button" class="btn btn-secondary btn-xs">
              📋 Chép bài học sinh để sửa
            </button>
          </div>
          <textarea id="corrected-essay-input" class="textarea-field" rows="8" placeholder="Dán hoặc sửa trực tiếp bài viết hoàn chỉnh tại đây...">${escapeHtml(
            selectedSub.corrected_essay || ""
          )}</textarea>
        </div>

        <div class="row-end">
          <button id="save-grade-btn" type="button" class="btn btn-primary">
            💾 Lưu điểm &amp; Nhận xét
          </button>
        </div>
      </div>
    `;
  }

  els.tutorView.innerHTML = `
    <div class="tutor-header-bar">
      <div>
        <h1 style="margin:0; font-size:1.35rem; color:var(--green-text);">Khu vực Chữa bài (Gia sư 1-1)</h1>
        <p style="margin:2px 0 0; font-size:0.86rem; color:var(--muted);">Chấm theo 4 tiêu chí IELTS, nhận xét và lưu bản sửa mẫu cho học sinh xem lại.</p>
      </div>
      <div class="row-end">
        <button id="open-change-pin-btn" type="button" class="btn btn-secondary btn-sm">🔑 Đổi PIN</button>
        <button id="lock-tutor-btn" type="button" class="btn btn-outline-green btn-sm">🔒 Khóa</button>
      </div>
    </div>

    <div class="stats-row">
      <div class="stat-card"><div class="stat-label">Tổng bài đang lọc</div><div class="stat-value">${total}</div></div>
      <div class="stat-card"><div class="stat-label">Chờ chữa</div><div class="stat-value" style="color:var(--amber-dark);">${pendingCount}</div></div>
      <div class="stat-card"><div class="stat-label">Đã chữa</div><div class="stat-value">${gradedCount}</div></div>
    </div>

    <div class="tutor-layout">
      <div class="card" style="padding:16px;">
        <div class="stack-md">
          <input
            id="tutor-filter-student"
            class="input-field"
            type="text"
            placeholder="Tìm theo tên học sinh..."
            value="${escapeHtml(state.tutorFilters.student)}"
          />
          <div class="filters-row">
            <select id="tutor-filter-type" class="select-field">
              <option value="all" ${state.tutorFilters.type === "all" ? "selected" : ""}>Tất cả dạng bài</option>
              ${typeOptions}
            </select>
            <select id="tutor-filter-status" class="select-field">
              <option value="all" ${state.tutorFilters.status === "all" ? "selected" : ""}>Mọi trạng thái</option>
              <option value="pending" ${state.tutorFilters.status === "pending" ? "selected" : ""}>Chờ chữa</option>
              <option value="graded" ${state.tutorFilters.status === "graded" ? "selected" : ""}>Đã chữa</option>
            </select>
          </div>
          <div class="submission-list">${listHtml}</div>
        </div>
      </div>

      <div>${detailHtml}</div>
    </div>
  `;

  // Bind top tutor actions
  document.getElementById("open-change-pin-btn").addEventListener("click", () => {
    els.newPinInput.value = "";
    els.pinModal.classList.remove("hidden");
    els.newPinInput.focus();
  });

  document.getElementById("lock-tutor-btn").addEventListener("click", () => {
    state.tutorPin = "";
    state.tutorAuthenticated = false;
    sessionStorage.removeItem("gw_tutor_pin");
    renderTutorView();
  });

  // Filters
  const filterStudentEl = document.getElementById("tutor-filter-student");
  const filterTypeEl = document.getElementById("tutor-filter-type");
  const filterStatusEl = document.getElementById("tutor-filter-status");

  const applyFilters = async () => {
    state.tutorFilters.student = filterStudentEl.value;
    state.tutorFilters.type = filterTypeEl.value;
    state.tutorFilters.status = filterStatusEl.value;
    await fetchSubmissionsForTutor();
    renderTutorView();
  };

  let filterTimer = null;
  filterStudentEl.addEventListener("input", () => {
    clearTimeout(filterTimer);
    filterTimer = setTimeout(applyFilters, 260);
  });
  filterTypeEl.addEventListener("change", applyFilters);
  filterStatusEl.addEventListener("change", applyFilters);

  // Select submission item
  els.tutorView.querySelectorAll(".submission-item").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.selectedSubmissionId = Number(btn.dataset.subId);
      renderTutorDashboard();
    });
  });

  if (selectedSub) {
    const scoreTa = document.getElementById("score-ta");
    const scoreCc = document.getElementById("score-cc");
    const scoreLr = document.getElementById("score-lr");
    const scoreGra = document.getElementById("score-gra");
    const overallPreview = document.getElementById("overall-preview");

    const updateOverallPreview = () => {
      const val = computeIeltsOverall([scoreTa.value, scoreCc.value, scoreLr.value, scoreGra.value]);
      overallPreview.textContent = val ?? "—";
    };
    [scoreTa, scoreCc, scoreLr, scoreGra].forEach((sel) =>
      sel.addEventListener("change", updateOverallPreview)
    );

    document.getElementById("copy-student-essay-btn").addEventListener("click", () => {
      const correctedEl = document.getElementById("corrected-essay-input");
      correctedEl.value = selectedSub.essay_text;
      correctedEl.focus();
      showToast("Đã chép bài học sinh sang khung sửa mẫu.");
    });

    document.getElementById("save-grade-btn").addEventListener("click", async () => {
      try {
        const res = await apiRequest(`/api/submissions/${selectedSub.id}`, {
          method: "PUT",
          headers: { "X-Tutor-Pin": state.tutorPin },
          body: JSON.stringify({
            score_ta: scoreTa.value ? Number(scoreTa.value) : null,
            score_cc: scoreCc.value ? Number(scoreCc.value) : null,
            score_lr: scoreLr.value ? Number(scoreLr.value) : null,
            score_gra: scoreGra.value ? Number(scoreGra.value) : null,
            tutor_feedback: document.getElementById("tutor-feedback-input").value,
            corrected_essay: document.getElementById("corrected-essay-input").value,
            status: "graded",
          }),
        });
        const idx = state.submissions.findIndex((s) => s.id === selectedSub.id);
        if (idx >= 0) state.submissions[idx] = res.submission;
        await refreshPendingCount();
        renderTutorDashboard();
        showToast("Đã lưu điểm và nhận xét!");
      } catch (err) {
        if (err.status === 401) {
          state.tutorAuthenticated = false;
          sessionStorage.removeItem("gw_tutor_pin");
          renderTutorView();
        }
        showToast(`Không thể lưu: ${err.message}`, true);
      }
    });

    document.getElementById("delete-sub-btn").addEventListener("click", async () => {
      if (!confirm(`Xóa bài nộp của ${selectedSub.student_name}?`)) return;
      try {
        await apiRequest(`/api/submissions/${selectedSub.id}`, {
          method: "DELETE",
          headers: { "X-Tutor-Pin": state.tutorPin },
        });
        await fetchSubmissionsForTutor();
        await refreshPendingCount();
        renderTutorDashboard();
        showToast("Đã xóa bài nộp.");
      } catch (err) {
        showToast(`Lỗi khi xóa: ${err.message}`, true);
      }
    });
  }
}

function renderTutorView() {
  if (!state.tutorAuthenticated) {
    renderTutorPinGate();
  } else {
    renderTutorDashboard();
  }
}

function switchMainView(view) {
  state.mainView = view;
  const isLearn = view === "learn";
  els.navLearnBtn.classList.toggle("active", isLearn);
  els.navTutorBtn.classList.toggle("active", !isLearn);
  els.learnView.classList.toggle("hidden", !isLearn);
  els.tutorView.classList.toggle("hidden", isLearn);
  if (!isLearn) {
    renderTutorView();
  }
}

// ======================================================
// INIT & EVENT LISTENERS
// ======================================================

function bindGlobalEvents() {
  els.navLearnBtn.addEventListener("click", () => switchMainView("learn"));
  els.navTutorBtn.addEventListener("click", async () => {
    if (state.tutorPin && !state.tutorAuthenticated) {
      try {
        const valid = await verifyTutorPin(state.tutorPin);
        if (valid) {
          state.tutorAuthenticated = true;
          await fetchSubmissionsForTutor();
        }
      } catch {
        // fallback to pin gate
      }
    } else if (state.tutorAuthenticated) {
      await fetchSubmissionsForTutor().catch(() => {});
    }
    switchMainView("tutor");
  });

  els.tabTheoryBtn.addEventListener("click", () => {
    state.activeLearnTab = "theory";
    renderLearningWorkspace();
  });

  els.tabPracticeBtn.addEventListener("click", () => {
    state.activeLearnTab = "practice";
    renderLearningWorkspace();
  });

  els.openGradedModalBtn.addEventListener("click", openGradedModal);
  els.closeGradedModalBtn.addEventListener("click", closeGradedModal);
  els.gradedModal.addEventListener("click", (e) => {
    if (e.target === els.gradedModal) closeGradedModal();
  });

  const closePinModal = () => els.pinModal.classList.add("hidden");
  els.closePinModalBtn.addEventListener("click", closePinModal);
  els.cancelPinModalBtn.addEventListener("click", closePinModal);
  els.pinModal.addEventListener("click", (e) => {
    if (e.target === els.pinModal) closePinModal();
  });

  els.changePinForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const newPin = els.newPinInput.value.trim();
    try {
      await apiRequest("/api/auth/pin", {
        method: "PUT",
        headers: { "X-Tutor-Pin": state.tutorPin },
        body: JSON.stringify({ newPin }),
      });
      state.tutorPin = newPin;
      sessionStorage.setItem("gw_tutor_pin", newPin);
      closePinModal();
      showToast("Đã cập nhật mã PIN mới!");
    } catch (err) {
      showToast(err.message, true);
    }
  });
}

async function init() {
  bindGlobalEvents();
  renderLearningWorkspace();
  await refreshPendingCount();
}

init();
