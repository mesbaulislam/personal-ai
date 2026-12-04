/* =========================================================
   PERSONAL AI — V2.1 CLOUD HISTORY
   ========================================================= */

const API_BASE = "";


/* =========================================================
   LOGIN ELEMENTS
   ========================================================= */

const loginScreen =
    document.getElementById("loginScreen");

const loginForm =
    document.getElementById("loginForm");

const loginUsername =
    document.getElementById("loginUsername");

const loginPassword =
    document.getElementById("loginPassword");

const loginBtn =
    document.getElementById("loginBtn");

const loginError =
    document.getElementById("loginError");

const app =
    document.getElementById("app");


/* =========================================================
   CHAT ELEMENTS
   ========================================================= */

const chatForm =
    document.getElementById("chatForm");

const messageInput =
    document.getElementById("messageInput");


document.addEventListener(
    "click",
    event => {

        const suggestion =
            event.target.closest(
                ".welcome-suggestion"
            );

        if (!suggestion || !messageInput) {
            return;
        }

        messageInput.value =
            suggestion.dataset.prompt || "";

        messageInput.dispatchEvent(
            new Event("input")
        );

        messageInput.focus();
    }
);
const messages =
    document.getElementById("messages");

const uploadBtn =
    document.getElementById("uploadBtn");

const imageInput =
    document.getElementById("imageInput");

const fileBtn =
    document.getElementById("fileBtn");

    const fileInput =
    document.getElementById("fileInput");
let selectedFile = null;
const filePreview =
    document.getElementById("filePreview");

const filePreviewName =
    document.getElementById("filePreviewName");

const removeFile =
    document.getElementById("removeFile");
if (fileBtn && fileInput) {

    fileBtn.addEventListener(
        "click",
        () => {
            fileInput.click();
        }
    );
if (removeFile) {
    removeFile.addEventListener(
        "click",
        () => {
            selectedFile = null;

            fileInput.value = "";

            if (filePreview) {
                filePreviewName.textContent =
                    "";

                filePreview.style.display =
                "none";
                ;
            }
        }
    );
}
    fileInput.addEventListener(
        "change",
        async () => {

            const file =
                fileInput.files[0];

            if (!file) {
                return;
            }

            const allowedTypes = [
                "text/plain",
                "application/pdf",
                "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
            ];

            const allowedExtensions = [
                ".txt",
                ".pdf",
                ".docx"
            ];

            const filename =
                file.name.toLowerCase();

            const validType =
                allowedTypes.includes(
                    file.type
                );

            const validExtension =
                allowedExtensions.some(
                    ext =>
                        filename.endsWith(ext)
                );

            if (
                !validType &&
                !validExtension
            ) {
                alert(
                    "শুধু TXT, PDF এবং DOCX file দেওয়া যাবে।"
                );

                fileInput.value = "";
                return;
            }

            // Maximum 10 MB
            if (
                file.size >
                10 * 1024 * 1024
            ) {
                alert(
                    "File size সর্বোচ্চ 10 MB হতে পারবে।"
                );

                fileInput.value = "";
                return;
            }

            try {

                fileBtn.classList.add("is-loading");
                fileBtn.disabled = true;

                const formData =
                    new FormData();

                formData.append(
                    "file",
                    file
                );

                /* Phase 6 — the chat id is only used for the
                   R2 key prefix. A real (numeric) chat id is
                   sent when one exists; otherwise the server
                   stores the file under "general". */
                const uploadChat =
                    typeof getCurrentChat === "function"
                        ? getCurrentChat()
                        : null;

                if (
                    uploadChat &&
                    /^\d+$/.test(String(uploadChat.id))
                ) {
                    formData.append(
                        "chat_id",
                        String(uploadChat.id)
                    );
                }

                const data =
                    await apiRequest(
                        "/upload-file",
                        {
                            method: "POST",
                            body: formData
                        }
                    );

                /* Phase 6 — data.file holds the R2 record
                   (r2_key, filename, size_bytes, mime_type)
                   when permanent storage is on, else null. */
                selectedFile = {
                    name:
                        data.filename,
                    text:
                        data.text,
                    r2:
                        data.file || null
                };
if (filePreview) {
    filePreviewName.textContent =
        data.filename;

    filePreview.style.display =
        "flex";
}
                fileBtn.classList.remove("is-loading");

                alert(
                    `File loaded: ${data.filename}` +
                    (
                        data.r2_warning
                            ? `\n\n${data.r2_warning}`
                            : ""
                    )
                );

            } catch (error) {

                console.error(
                    "File upload error:",
                    error
                );

                selectedFile = null;

                alert(
                    error.message ||
                    "File upload failed."
                );

                fileBtn.classList.remove("is-loading");

            } finally {

                fileBtn.classList.remove("is-loading");
                fileBtn.disabled = false;
                fileInput.value = "";

            }
        }
    );
}


const imagePreview =
    document.getElementById("imagePreview");

const previewImage =
    document.getElementById("previewImage");

const removeImage =
    document.getElementById("removeImage");

const newChatBtn =
    document.getElementById("newChat");

const mobileMenu =
    document.getElementById("mobileMenu");

const sidebar =
    document.querySelector(".sidebar");

/* =========================================================
   SIDEBAR — STEP 2 DESKTOP CONTROLS
   ========================================================= */

const sidebarToggle =
    document.getElementById("sidebarToggle");

const sidebarResizer =
    document.getElementById("sidebarResizer");

let sidebarCollapsed =
    localStorage.getItem(
        "personalAI_sidebarCollapsed"
    ) === "true";

let sidebarWidth =
    Number(
        localStorage.getItem(
            "personalAI_sidebarWidth"
        )
    ) || 272;

sidebarWidth = Math.min(
    380,
    Math.max(
        220,
        sidebarWidth
    )
);

function applySidebarLayout() {

    if (!sidebar) {
        return;
    }

    const isMobile =
        window.innerWidth <= 700;

    if (!isMobile) {

        document.documentElement.style.setProperty(
            "--sidebar-width",
            sidebarCollapsed
                ? "76px"
                : `${sidebarWidth}px`
        );

        document.documentElement.style.setProperty(
            "--image-preview-offset",
            sidebarCollapsed
                ? "38px"
                : `${sidebarWidth / 2}px`
        );

    }

    sidebar.classList.toggle(
        "collapsed",
        !isMobile && sidebarCollapsed
    );

    if (sidebarToggle) {

        sidebarToggle.innerHTML = sidebarCollapsed
            ? `<svg class="sidebar-toggle-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>`
            : `<svg class="sidebar-toggle-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg>`;

        sidebarToggle.title =
            sidebarCollapsed
                ? "Expand sidebar"
                : "Collapse sidebar";

        sidebarToggle.setAttribute(
            "aria-label",
            sidebarCollapsed
                ? "Expand sidebar"
                : "Collapse sidebar"
        );

        sidebarToggle.setAttribute(
            "aria-expanded",
            String(!sidebarCollapsed)
        );
    }
}

applySidebarLayout();

if (sidebarToggle) {

    sidebarToggle.addEventListener(
        "click",
        () => {

            if (window.innerWidth <= 700) {
                return;
            }

            sidebarCollapsed =
                !sidebarCollapsed;

            localStorage.setItem(
                "personalAI_sidebarCollapsed",
                String(sidebarCollapsed)
            );

            applySidebarLayout();
        }
    );
}

if (sidebarResizer && sidebar) {

    let resizingSidebar = false;
    let startX = 0;
    let startWidth = sidebarWidth;

    sidebarResizer.addEventListener(
        "pointerdown",
        event => {

            if (window.innerWidth <= 700 || sidebarCollapsed) {
                return;
            }

            resizingSidebar = true;
            startX = event.clientX;
            startWidth = sidebarWidth;

            sidebar.classList.add(
                "resizing"
            );

            sidebarResizer.setPointerCapture?.(
                event.pointerId
            );

            event.preventDefault();
        }
    );

    sidebarResizer.addEventListener(
        "pointermove",
        event => {

            if (!resizingSidebar) {
                return;
            }

            sidebarWidth = Math.min(
                380,
                Math.max(
                    220,
                    startWidth +
                        (event.clientX - startX)
                )
            );

            localStorage.setItem(
                "personalAI_sidebarWidth",
                String(Math.round(sidebarWidth))
            );

            applySidebarLayout();
        }
    );

    const stopSidebarResize = () => {

        if (!resizingSidebar) {
            return;
        }

        resizingSidebar = false;

        sidebar.classList.remove(
            "resizing"
        );
    };

    sidebarResizer.addEventListener(
        "pointerup",
        stopSidebarResize
    );

    sidebarResizer.addEventListener(
        "pointercancel",
        stopSidebarResize
    );

    sidebarResizer.addEventListener(
        "dblclick",
        () => {

            sidebarWidth = 272;

            localStorage.setItem(
                "personalAI_sidebarWidth",
                "272"
            );

            applySidebarLayout();
        }
    );
}

window.addEventListener(
    "resize",
    applySidebarLayout
);

const sendBtn =
    document.getElementById("sendBtn");

const modelPicker =
    document.getElementById("modelPicker");

/* Phase 5.2: live-check status pill beside the model
   picker (hidden until a model has been checked). */
const modelCheckDot =
    document.getElementById("modelCheckDot");

const stopBtn =
    document.getElementById("stopBtn");

const voiceBtn =
    document.getElementById("voiceBtn");

let voiceRecognition = null;
let isRecordingVoice = false;

if (
    voiceBtn &&
    (
        "SpeechRecognition" in window ||
        "webkitSpeechRecognition" in window
    )
) {
    const SpeechRecognition =
        window.SpeechRecognition ||
        window.webkitSpeechRecognition;

    voiceRecognition =
        new SpeechRecognition();

    voiceRecognition.continuous = false;
    voiceRecognition.interimResults = false;
    voiceRecognition.lang = "bn-BD";

    voiceRecognition.onstart = () => {
        isRecordingVoice = true;

        voiceBtn.classList.add(
            "recording"
        );

        voiceBtn.title = "Stop recording";
    };

    voiceRecognition.onresult = (
        event
    ) => {
        const transcript =
            event.results[0][0].transcript;

        if (transcript) {
            messageInput.value =
                (
                    messageInput.value
                    ? messageInput.value + " "
                    : ""
                ) + transcript;

            messageInput.dispatchEvent(
                new Event("input")
            );

            messageInput.focus();
        }
    };

    voiceRecognition.onerror = (
        event
    ) => {
        console.error(
            "Voice recognition error:",
            event.error
        );
    };

    voiceRecognition.onend = () => {
        isRecordingVoice = false;

        voiceBtn.classList.remove(
            "recording"
        );

        voiceBtn.title = "Voice input";
    };

    voiceBtn.addEventListener(
        "click",
        () => {
            if (isRecordingVoice) {
                voiceRecognition.stop();
            } else {
                voiceRecognition.start();
            }
        }
    );

} else if (voiceBtn) {
    voiceBtn.disabled = true;
    voiceBtn.title =
        "Voice input is not supported in this browser";
}

const plusMenuBtn = document.getElementById("plusMenuBtn");
const plusMenu = document.getElementById("plusMenu");

if (plusMenuBtn && plusMenu) {
    const closePlusMenu = () => {
        plusMenu.hidden = true;
        plusMenuBtn.setAttribute("aria-expanded", "false");
        plusMenuBtn.classList.remove("open");
    };

    plusMenuBtn.addEventListener("click", (event) => {
        event.stopPropagation();
        const open = plusMenu.hidden;
        plusMenu.hidden = !open;
        plusMenuBtn.setAttribute("aria-expanded", String(open));
        plusMenuBtn.classList.toggle("open", open);
    });

    plusMenu.addEventListener("click", (event) => {
        event.stopPropagation();
        const item = event.target.closest(".composer-menu-item");
        if (item && item.id !== "webSearchBtn") {
            closePlusMenu();
        }
    });

    document.addEventListener("click", (event) => {
        if (!plusMenu.contains(event.target) && event.target !== plusMenuBtn) {
            closePlusMenu();
        }
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && !plusMenu.hidden) {
            closePlusMenu();
            plusMenuBtn.focus();
        }
    });
}

const chatList =
    document.getElementById("chatList");

const pinnedList =
    document.getElementById("pinnedList");

const pinnedSection =
    document.getElementById("pinnedSection");

const recentsSection =
    document.getElementById("recentsSection");

const recentsLabel =
    document.getElementById("recentsLabel");

const trashList =
    document.getElementById("trashList");

const trashSection =
    document.getElementById("trashSection");


/* =========================================================
   STATE
   ========================================================= */

let selectedImage = null;

let chats = [];

let trashedChats = [];

let currentChatId =
    localStorage.getItem("personalAI_currentChat");

let conversationHistory = [];

let searchInput = null;

let editingMessageIndex = null;

/* =========================================================
   CHAT FOLDERS STATE
   ========================================================= */

let folders = [];
let currentFolderId = null;
let folderPicker = null;

const folderList =
    document.getElementById("folderList");

const newFolderBtn =
    document.getElementById("newFolderBtn");


let currentTheme =
    localStorage.getItem("personalAI_theme") ||
    "dark";

let currentAccent =
    localStorage.getItem(
        "personalAI_accent"
    ) || "#ffffff";

let currentFontSize =
    localStorage.getItem(
        "personalAI_fontSize"
    ) || "medium";
function applyFontSize() {

    const size =
        currentFontSize === "small"
            ? "13px"
            : currentFontSize === "large"
                ? "17px"
                : "15px";

    document.documentElement.style.setProperty(
        "--chat-font-size",
        size
    );

    document
        .querySelectorAll(".message-text")
        .forEach(element => {
            element.style.setProperty(
                "font-size",
                size,
                "important"
            );
        });

    localStorage.setItem(
        "personalAI_fontSize",
        currentFontSize
    );
}

applyFontSize();

function applyTheme() {

    document.documentElement.setAttribute(
        "data-theme",
        currentTheme
    );

    localStorage.setItem(
        "personalAI_theme",
        currentTheme
    );
}


applyTheme();


const themeBtn =
    document.getElementById("themeBtn");
function applyAccent() {

    document.documentElement.style.setProperty(
        "--accent",
        currentAccent
    );

    localStorage.setItem(
        "personalAI_accent",
        currentAccent
    );
}
applyAccent();

/* =========================================================
   SETTINGS PANEL — STEP 1
   ========================================================= */

let settingsPanel = null;

let enterToSendEnabled =
    localStorage.getItem(
        "personalAI_enterToSend"
    ) !== "false";

let messageTimestampEnabled =
    localStorage.getItem(
        "personalAI_messageTimestamp"
    ) !== "false";
let autoScrollEnabled =
    localStorage.getItem(
        "personalAI_autoScroll"
    ) !== "false";

let notificationsEnabled =
    localStorage.getItem(
        "personalAI_notifications"
    ) !== "false";

 let webSearchEnabled =
    localStorage.getItem(
        "personalAI_webSearch"
    ) !== "false";

let privateModeEnabled =
    localStorage.getItem(
        "personalAI_privateMode"
    ) === "true";

/* =========================================================
   PHASE 1 — MODEL + STREAMING STATE
   ========================================================= */

let availableModels = [];

/* Phase 5.1: no default model — built-in providers were
   removed. A saved value is kept only if it is a valid
   custom-provider model ("custom::<provider>::<model>");
   anything else (e.g. an old built-in model id) is
   discarded. */
let currentModel =
    localStorage.getItem("personalAI_model") || "";

if (
    currentModel &&
    !currentModel.startsWith("custom::")
) {
    currentModel = "";
    localStorage.setItem("personalAI_model", "");
}

let currentCreativity = (() => {
    const saved = parseInt(
        localStorage.getItem(
            "personalAI_creativity"
        ) || "50",
        10
    );
    return isNaN(saved)
        ? 50
        : Math.max(0, Math.min(100, saved));
})();

let currentAnswerLength =
    localStorage.getItem(
        "personalAI_answerLength"
    ) || "medium";

if (
    ["short", "medium", "long"].indexOf(
        currentAnswerLength
    ) < 0
) {
    currentAnswerLength = "medium";
}

/* =========================================================
   PHASE 3 — PERSONA + CUSTOM INSTRUCTIONS
   ========================================================= */

const PERSONAS = [
    {
        id: "default",
        label: "Default",
    },
    {
        id: "teacher",
        label: "Teacher",
    },
    {
        id: "programmer",
        label: "Programmer",
    },
    {
        id: "bengali_friend",
        label: "Bengali Friend",
    },
];

let currentPersona =
    localStorage.getItem(
        "personalAI_persona"
    ) || "default";

if (
    !PERSONAS.some(
        persona => persona.id === currentPersona
    )
) {
    currentPersona = "default";
}

let customInstructions =
    localStorage.getItem(
        "personalAI_customInstructions"
    ) || "";

/* Attach persona + custom instructions to any AI
   request, so the backend can build the system prompt. */
function appendAiPersonalization(formData) {

    formData.append(
        "persona",
        currentPersona || "default"
    );

    formData.append(
        "custom_instructions",
        customInstructions || ""
    );
}

function isBengaliText(text) {
    return /[\u0980-\u09FF]/.test(
        String(text || "")
    );
}

let chatModels = (() => {
    try {
        return JSON.parse(
            localStorage.getItem(
                "personalAI_chatModels"
            ) || "{}"
        ) || {};
    } catch (error) {
        return {};
    }
})();

let streamController = null;

const privateModeBtn =
    document.getElementById(
        "privateModeBtn"
    );

function updatePrivateModeButton() {

    if (!privateModeBtn) {
        return;
    }

    privateModeBtn.classList.toggle(
        "active",
        privateModeEnabled
    );

    privateModeBtn.setAttribute(
        "aria-pressed",
        String(privateModeEnabled)
    );

    privateModeBtn.innerHTML = `
        <svg class="private-mode-icon" viewBox="0 0 24 24" aria-hidden="true">
            <rect x="5" y="10" width="14" height="11" rx="2"/>
            <path d="M8 10V7a4 4 0 0 1 8 0v3"/>
        </svg>
        <span class="private-mode-label">Private</span>
    `;

    privateModeBtn.title =
        privateModeEnabled
            ? "Private Mode: On"
            : "Private Mode: Off";
}

updatePrivateModeButton();

if (privateModeBtn) {

    privateModeBtn.addEventListener(
        "click",
        () => {

            privateModeEnabled =
                !privateModeEnabled;

            localStorage.setItem(
                "personalAI_privateMode",
                String(privateModeEnabled)
            );

            updatePrivateModeButton();

            if (privateModeEnabled) {
                setCurrentChat(null);

                conversationHistory = [];


                renderMessages(null);
            }
        }
    );
}

const webSearchBtn =
    document.getElementById("webSearchBtn");

if (webSearchBtn) {

    if (!document.getElementById("personal-ai-web-search-style")) {
        const webSearchStyle = document.createElement("style");
        webSearchStyle.id = "personal-ai-web-search-style";
        webSearchStyle.textContent = `
            #webSearchBtn {
                position: relative;
                transition: background 0.2s ease, border-color 0.2s ease,
                    box-shadow 0.2s ease, transform 0.15s ease;
            }

            #webSearchBtn:active {
                transform: scale(0.985);
            }
        `;
        document.head.appendChild(webSearchStyle);
    }

    const updateWebSearchButton = () => {
        webSearchBtn.classList.toggle(
            "active",
            webSearchEnabled
        );

        webSearchBtn.setAttribute(
            "aria-pressed",
            String(webSearchEnabled)
        );

        webSearchBtn.title =
            webSearchEnabled
                ? "Web Search: ON — click to turn OFF"
                : "Web Search: OFF — click to turn ON";
    };

    updateWebSearchButton();

    webSearchBtn.addEventListener(
        "click",
        () => {

            webSearchEnabled =
                !webSearchEnabled;

            localStorage.setItem(
                "personalAI_webSearch",
                String(webSearchEnabled)
            );

            updateWebSearchButton();
        }
    );
}
function applyMessageTimestampSetting() {

    document
        .querySelectorAll(
            ".message-timestamp"
        )
        .forEach(element => {
            element.style.display =
                messageTimestampEnabled
                    ? ""
                    : "none";
        });
}




function injectSettingsStyles() {

    if (
        document.getElementById(
            "personal-ai-settings-styles"
        )
    ) {
        return;
    }

    const style =
        document.createElement("style");

    style.id =
        "personal-ai-settings-styles";

    style.textContent = `
        /* Phase 5: ChatGPT-style left-side drawer — the
           backdrop fades in, the panel slides in from the
           left over ~220ms. Wider than the old centered
           430px modal, full height. (Phase 4.2 put it on
           the right; moved left because the chat history
           sidebar lives on the left.) */
        @keyframes personal-ai-settings-fade-in {
            from { opacity: 0; }
            to { opacity: 1; }
        }

        @keyframes personal-ai-settings-slide-in {
            from {
                opacity: 0;
                transform: translateX(-48px);
            }
            to {
                opacity: 1;
                transform: translateX(0);
            }
        }

        .personal-ai-settings-overlay {
            position: fixed;
            inset: 0;
            z-index: 6000;
            display: flex;
            align-items: stretch;
            justify-content: flex-start;
            box-sizing: border-box;
            background: rgba(0, 0, 0, 0.42);
            backdrop-filter: blur(3px);
            -webkit-backdrop-filter: blur(3px);
            animation: personal-ai-settings-fade-in 200ms ease-out;
        }

        /* Phase 4.2 safety: never let a display rule beat
           the hidden attribute on the drawer (the same
           defect fixed for the image dialog in 4.1). */
        .personal-ai-settings-overlay[hidden],
        .personal-ai-settings-panel[hidden] {
            display: none !important;
        }

        .personal-ai-settings-panel {
            width: min(94vw, 520px);
            height: 100%;
            max-height: none;
            overflow-y: auto;
            box-sizing: border-box;
            padding: 18px;
            border: 1px solid var(--border);
            border-left: 0;
            border-radius: 0 16px 16px 0;
            background: var(--card);
            color: var(--text);
            box-shadow: 18px 0 60px rgba(0, 0, 0, 0.35);
            transform-origin: left center;
            will-change: transform, opacity;
            animation: personal-ai-settings-slide-in 220ms ease-out;
        }

        .personal-ai-settings-head {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 12px;
            margin-bottom: 16px;
        }

        .personal-ai-settings-title {
            font-size: 18px;
            font-weight: 700;
        }

        .personal-ai-settings-close {
            width: 34px;
            height: 34px;
            border: 0;
            border-radius: 9px;
            background: var(--hover);
            color: var(--text);
            cursor: pointer;
            font-size: 18px;
        }

        .personal-ai-settings-section {
            margin-top: 14px;
        }

        .personal-ai-settings-section-title {
            margin-bottom: 7px;
            font-size: 12px;
            font-weight: 700;
            opacity: 0.6;
            text-transform: uppercase;
            letter-spacing: 0.05em;
        }

        .personal-ai-settings-row {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 12px;
            width: 100%;
            padding: 11px 12px;
            box-sizing: border-box;
            border: 1px solid var(--border);
            border-radius: 11px;
            background: var(--hover);
            color: var(--text);
        }

        .personal-ai-settings-row + .personal-ai-settings-row {
            margin-top: 7px;
        }

        .personal-ai-settings-row-main {
            min-width: 0;
        }

        .personal-ai-settings-row-title {
            font-size: 14px;
            font-weight: 600;
        }

        .personal-ai-settings-row-subtitle {
            margin-top: 2px;
            font-size: 11px;
            opacity: 0.58;
        }

        .personal-ai-settings-action {
            flex-shrink: 0;
            padding: 7px 10px;
            border: 1px solid var(--border);
            border-radius: 9px;
            background: var(--card);
            color: var(--text);
            cursor: pointer;
            font-size: 12px;
        }

        .personal-ai-settings-action:hover,
        .personal-ai-settings-close:hover {
            filter: brightness(1.06);
        }

        .personal-ai-settings-input {
            width: 100%;
            box-sizing: border-box;
            margin-top: 7px;
            padding: 9px 10px;
            border: 1px solid var(--border);
            border-radius: 9px;
            background: var(--card);
            color: var(--text);
            font-size: 13px;
        }

        .personal-ai-settings-textarea {
            min-height: 74px;
            resize: vertical;
            line-height: 1.5;
        }

        .personal-ai-settings-full-row {
            display: block;
        }

        .personal-ai-settings-range {
            flex-shrink: 0;
            display: flex;
            align-items: center;
            gap: 8px;
        }

        .personal-ai-settings-range input[type="range"] {
            width: 110px;
            accent-color: var(--accent);
            cursor: pointer;
        }

        .personal-ai-settings-range-value {
            min-width: 34px;
            text-align: right;
            font-size: 12px;
            font-weight: 600;
        }

        @media (max-width: 700px) {
            .personal-ai-settings-panel {
                width: 100vw;
                border-radius: 0;
            }
        }
    `;

    document.head.appendChild(style);
}


function closeSettingsPanel() {

    if (settingsPanel) {
        settingsPanel.remove();
        settingsPanel = null;
        document.body.style.overflow = "";
    }
}


/* ---------- Providers section (Phase 5.1) ----------
   Phase 5.1: built-in providers were removed completely —
   this section lists ONLY the providers the user adds.
   A provider is just a name + base URL + API key
   (optional). The model is picked AFTER selecting the
   provider (fetched /models list or a typed model ID).
   The key lives only in this browser (localStorage). */

async function testCustomProvider(provider) {
    const base = provider.baseUrl.replace(/\/+$/, "");
    const modelsUrl = base + "/models";
    const chatUrl = base + "/chat/completions";

    const statusText = status => {
        if (status === 401) {
            return (
                "চাবি ভুল বা মেয়াদ শেষ (401) — "
                + "চাবিটা আবার দেখো।"
            );
        }

        if (status === 404) {
            return (
                "মডেল বা ঠিকানা পাওয়া যায়নি (404) — "
                + "Base URL আর মডেলের নাম দেখো।"
            );
        }

        if (status === 429) {
            return (
                "বেশি request (429) — একটু পরে আবার "
                + "চেষ্টা করো।"
            );
        }

        return (
            "কানেক্ট হয়নি (" + status + ") — "
            + "Base URL দেখো।"
        );
    };

    /* Step 1: GET {base}/models (key only if given). A
       good list also feeds the model picker. */
    try {
        const controller = new AbortController();
        const timer = setTimeout(
            () => controller.abort(),
            15000
        );

        let response;

        const modelHeaders = {};

        if ((provider.apiKey || "").trim()) {
            modelHeaders["Authorization"] =
                "Bearer " + provider.apiKey;
        }

        try {
            response = await fetch(modelsUrl, {
                method: "GET",
                headers: modelHeaders,
                signal: controller.signal,
            });
        } finally {
            clearTimeout(timer);
        }

        if (response.ok) {
            /* Remember the list: the model picker uses it. */
            try {
                const ids = providerModelIdsFromResponse(
                    await response.json()
                );

                if (ids.length) {
                    providerModelsCache[provider.id] = ids;
                }
            } catch (error) {
                /* A list we cannot read is fine — Test
                   already proved the connection. */
            }

            return { ok: true, message: "কানেক্ট হয়েছে" };
        }

        /* No usable /models route here: fall through to
           the chat probe below. */
    } catch (error) {
        /* Network/CORS failure on /models: try the chat
           probe — a missing /models route fails here too,
           but a working chat endpoint still proves the
           provider. */
    }

    /* Step 2 (fallback): a minimal 1-token chat
       completion with a dummy model id. A 404/400 here
       means the endpoint + key were accepted and only
       the (fake) model was rejected — the provider
       works, the user just types a real model ID later.
       Only a 401 means the key is wrong. */
    try {
        const controller = new AbortController();
        const timer = setTimeout(
            () => controller.abort(),
            15000
        );

        let response;

        const chatHeaders = {
            "Content-Type": "application/json",
        };

        if ((provider.apiKey || "").trim()) {
            chatHeaders["Authorization"] =
                "Bearer " + provider.apiKey;
        }

        try {
            response = await fetch(chatUrl, {
                method: "POST",
                headers: chatHeaders,
                body: JSON.stringify({
                    model: "test",
                    messages: [
                        { role: "user", content: "ping" },
                    ],
                    max_tokens: 1,
                }),
                signal: controller.signal,
            });
        } finally {
            clearTimeout(timer);
        }

        if (response.ok) {
            return { ok: true, message: "কানেক্ট হয়েছে" };
        }

        if (
            response.status === 404 ||
            response.status === 400
        ) {
            return {
                ok: true,
                message:
                    "কানেক্ট হয়েছে (মডেলের লিস্ট আনা "
                    + "যায়নি — মডেল আইডি লিখে ব্যবহার "
                    + "করো)",
            };
        }

        return {
            ok: false,
            message: statusText(response.status),
        };
    } catch (error) {
        return {
            ok: false,
            message:
                "ব্রাউজার থেকে সরাসরি যোগাযোগ করা "
                + "যায়নি — ঠিকানা দেখো (কিছু provider "
                + "ব্রাউজার থেকে সরাসরি কল বন্ধ রাখে)।",
        };
    }
}

function buildProvidersSection() {
    const section = document.createElement("div");
    section.className = "personal-ai-settings-section";
    section.id = "providersSection";

    const title = document.createElement("div");
    title.className = "personal-ai-settings-section-title";
    title.textContent = "Providers";
    section.appendChild(title);

    const intro = document.createElement("div");
    intro.className = "personal-ai-provider-note";
    intro.textContent =
        "যেকোনো OpenAI-compatible provider যোগ করো — "
        + "নাম, Base URL আর API key (key না থাকলে খালি "
        + "রাখা যায়)। মডেল পরে বাছবে: provider সিলেক্ট "
        + "করলে তার মডেলের লিস্ট আসবে, বা মডেল আইডি "
        + "লিখে ব্যবহার করতে পারবে। চাবি শুধু এই "
        + "ব্রাউজারে থাকে, সার্ভারে যায় না।";
    section.appendChild(intro);

    /* Phase 5.1: no built-in providers any more — this
       section lists only the providers the user adds. */

    /* Custom providers list (re-rendered on add/remove). */
    const listWrap = document.createElement("div");
    section.appendChild(listWrap);

    function renderCustomList() {
        listWrap.innerHTML = "";

        const providers = loadCustomProviders();

        if (!providers.length) {
            const empty = document.createElement("div");
            empty.className = "personal-ai-provider-note";
            empty.textContent =
                "এখনো কোনো custom provider যোগ করা "
                + "হয়নি।";
            listWrap.appendChild(empty);
            return;
        }

        providers.forEach(provider => {
            const card = document.createElement("div");
            card.className = "personal-ai-provider-card";
            card.setAttribute(
                "data-custom-provider",
                provider.id
            );

            const head = document.createElement("div");
            head.className =
                "personal-ai-provider-card-head";

            const nameEl = document.createElement("div");
            nameEl.className = "personal-ai-provider-name";
            nameEl.textContent = provider.name;

            const actions = document.createElement("div");
            actions.className =
                "personal-ai-provider-actions";

            const statusEl = document.createElement("div");
            statusEl.className =
                "personal-ai-provider-status";

            const testBtn = document.createElement("button");
            testBtn.type = "button";
            testBtn.className = "personal-ai-settings-action";
            testBtn.textContent = "Test";

            testBtn.addEventListener(
                "click",
                async () => {
                    testBtn.disabled = true;
                    testBtn.textContent = "Testing…";
                    statusEl.textContent = "";
                    statusEl.className =
                        "personal-ai-provider-status";

                    const result =
                        await testCustomProvider(provider);

                    statusEl.textContent = result.message;
                    statusEl.classList.add(
                        result.ok ? "ok" : "bad"
                    );

                    testBtn.disabled = false;
                    testBtn.textContent = "Test";
                }
            );

            /* Remove deletes the WHOLE provider (and its
               stored key) — two clicks to confirm.
               Individual models cannot be removed. */
            const removeBtn =
                document.createElement("button");
            removeBtn.type = "button";
            removeBtn.className =
                "personal-ai-settings-action";
            removeBtn.textContent = "Remove";
            removeBtn.setAttribute(
                "data-remove-provider",
                provider.id
            );

            removeBtn.addEventListener(
                "click",
                () => {
                    if (
                        removeBtn.getAttribute(
                            "data-confirm"
                        ) === "1"
                    ) {
                        removeCustomProvider(provider.id);
                        renderCustomList();
                        populateModelPicker();
                        return;
                    }

                    removeBtn.setAttribute(
                        "data-confirm",
                        "1"
                    );
                    removeBtn.textContent =
                        "নিশ্চিত? মুছে ফেলো";

                    setTimeout(() => {
                        if (removeBtn.isConnected) {
                            removeBtn.removeAttribute(
                                "data-confirm"
                            );
                            removeBtn.textContent = "Remove";
                        }
                    }, 5000);
                }
            );

            actions.appendChild(testBtn);
            actions.appendChild(removeBtn);
            head.appendChild(nameEl);
            head.appendChild(actions);
            card.appendChild(head);

            const meta = document.createElement("div");
            meta.className = "personal-ai-provider-meta";
            meta.textContent = provider.baseUrl;
            card.appendChild(meta);
            card.appendChild(statusEl);

            listWrap.appendChild(card);
        });
    }

    renderCustomList();

    /* Add-provider form. */
    const form = document.createElement("div");
    form.className = "personal-ai-provider-form";

    const nameLabel = document.createElement("label");
    nameLabel.textContent = "নাম";
    const nameInput = document.createElement("input");
    nameInput.type = "text";
    nameInput.className = "personal-ai-settings-input";
    nameInput.placeholder = "যেমন: Groq";
    nameInput.setAttribute("aria-label", "Provider name");

    const urlLabel = document.createElement("label");
    urlLabel.textContent = "Base URL";
    const urlInput = document.createElement("input");
    urlInput.type = "text";
    urlInput.className = "personal-ai-settings-input";
    urlInput.placeholder =
        "https://api.groq.com/openai/v1";
    urlInput.setAttribute("aria-label", "Base URL");

    const keyLabel = document.createElement("label");
    keyLabel.textContent = "API key (optional)";
    const keyInput = document.createElement("input");
    keyInput.type = "password";
    keyInput.className = "personal-ai-settings-input";
    keyInput.placeholder = "API key (না থাকলে খালি রাখো)";
    keyInput.setAttribute("aria-label", "API key");
    keyInput.setAttribute("autocomplete", "off");

    const errorEl = document.createElement("div");
    errorEl.className = "personal-ai-provider-error";

    const addBtn = document.createElement("button");
    addBtn.type = "button";
    addBtn.className = "personal-ai-settings-action";
    addBtn.textContent = "Add Provider";

    addBtn.addEventListener("click", () => {
        const name = nameInput.value.trim();
        const baseUrl = urlInput.value.trim();
        /* Phase 5.1: API key is optional, and no model
           IDs are asked here — the model is picked after
           selecting the provider. */
        const apiKey = keyInput.value.trim();

        if (!name) {
            errorEl.textContent =
                "Provider-এর একটা নাম দাও।";
            return;
        }

        if (!/^https?:\/\//i.test(baseUrl)) {
            errorEl.textContent =
                "Base URL http:// বা https:// দিয়ে শুরু "
                + "হতে হবে।";
            return;
        }

        const providers = loadCustomProviders();

        const newProvider = {
            id:
                "custom-"
                + Date.now().toString(36)
                + "-"
                + Math.floor(
                    Math.random() * 1000000
                ).toString(36),
            name: name,
            baseUrl: baseUrl.replace(/\/+$/, ""),
            apiKey: apiKey,
        };

        providers.push(newProvider);

        saveCustomProviders(providers);

        nameInput.value = "";
        urlInput.value = "";
        keyInput.value = "";
        errorEl.textContent = "";

        renderCustomList();
        populateModelPicker();

        /* First provider added: guide the user straight
           to picking a model for it. */
        if (providers.length === 1) {
            closeSettingsPanel();
            openModelChooser(newProvider.id);
        }
    });

    form.appendChild(nameLabel);
    form.appendChild(nameInput);
    form.appendChild(urlLabel);
    form.appendChild(urlInput);
    form.appendChild(keyLabel);
    form.appendChild(keyInput);
    form.appendChild(errorEl);
    form.appendChild(addBtn);
    section.appendChild(form);

    const warn = document.createElement("div");
    warn.className = "personal-ai-provider-note";
    warn.textContent =
        "সতর্কতা: চাবি শুধু তোমার ব্রাউজারে থাকে "
        + "(localStorage) — সার্ভারে, D1-এ বা কোথাও "
        + "আপলোড হয় না। স্ক্রিনশট শেয়ার করার সময় "
        + "চাবি দেখিও না।";
    section.appendChild(warn);

    return section;
}

/* Phase 7: optional scrollToTitle — "AI Personality" for the
   profile menu's Personalization item, "About" for Help. */
function openSettingsPanel(scrollToTitle) {

    closeSettingsPanel();
    injectSettingsStyles();

    settingsPanel =
        document.createElement("div");

    settingsPanel.className =
        "personal-ai-settings-overlay";

    settingsPanel.setAttribute(
        "role",
        "dialog"
    );

    settingsPanel.setAttribute(
        "aria-modal",
        "true"
    );

    const panel =
        document.createElement("div");

    panel.className =
        "personal-ai-settings-panel";

    panel.addEventListener(
        "click",
        event => {
            event.stopPropagation();
        }
    );

    const head =
        document.createElement("div");

    head.className =
        "personal-ai-settings-head";

    const title =
        document.createElement("div");

    title.className =
        "personal-ai-settings-title";

    title.innerHTML = `
        <svg class="settings-title-icon" viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="12" cy="12" r="3"/>
            <path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1-1.8 1.8-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.6V20h-2.6v-.2a1.7 1.7 0 0 0-1-1.6 1.7 1.7 0 0 0-1.9.3l-.1.1-1.8-1.8.1-.1A1.7 1.7 0 0 0 8 15a1.7 1.7 0 0 0-1.6-1H6v-2.6h.4A1.7 1.7 0 0 0 8 10a1.7 1.7 0 0 0-.3-1.9l-.1-.1 1.8-1.8.1.1a1.7 1.7 0 0 0 1.9.3 1.7 1.7 0 0 0 1-1.6V4h2.6v.2a1.7 1.7 0 0 0 1 1.6 1.7 1.7 0 0 0 1.9-.3l.1-.1 1.8 1.8-.1.1a1.7 1.7 0 0 0-.3 1.9 1.7 1.7 0 0 0 1.6 1H22v2.6h-.4a1.7 1.7 0 0 0-1.6 1Z"/>
        </svg>
        <span>Settings</span>
    `;

    const closeBtn =
        document.createElement("button");

    closeBtn.type = "button";
    closeBtn.className =
        "personal-ai-settings-close";
    closeBtn.textContent = "✕";
    closeBtn.title = "Close";

    closeBtn.addEventListener(
        "click",
        closeSettingsPanel
    );

    head.appendChild(title);
    head.appendChild(closeBtn);

    const appearanceSection =
        document.createElement("div");

    appearanceSection.className =
        "personal-ai-settings-section";

    const appearanceTitle =
        document.createElement("div");

    appearanceTitle.className =
        "personal-ai-settings-section-title";

    appearanceTitle.textContent =
        "Appearance";

    const themeRow =
        document.createElement("div");

    themeRow.className =
        "personal-ai-settings-row";

    const themeInfo =
        document.createElement("div");

    themeInfo.className =
        "personal-ai-settings-row-main";

    const themeName =
        document.createElement("div");

    themeName.className =
        "personal-ai-settings-row-title";

    themeName.textContent =
        "Theme";

    const themeSubtitle =
        document.createElement("div");

    themeSubtitle.className =
        "personal-ai-settings-row-subtitle";

    themeSubtitle.textContent =
        "Change between dark and light mode.";

    themeInfo.appendChild(themeName);
    themeInfo.appendChild(themeSubtitle);

    const themeAction =
        document.createElement("button");

    themeAction.type = "button";
    themeAction.className =
        "personal-ai-settings-action";

    const updateThemeAction =
        () => {
            themeAction.innerHTML =
                currentTheme === "dark"
                    ? `<svg class="settings-row-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 13.5A8.5 8.5 0 0 1 10.5 4 8.5 8.5 0 1 0 20 13.5Z"/></svg><span>Dark Mode</span>`
                    : `<svg class="settings-row-icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 20v2M2.5 12H5M19 12h2.5M5.2 5.2l1.6 1.6M17.2 17.2l1.6 1.6M18.8 5.2l-1.6 1.6M6.8 17.2l-1.6 1.6"/></svg><span>Light Mode</span>`;
        };

    updateThemeAction();

    themeAction.addEventListener(
        "click",
        () => {

            currentTheme =
                currentTheme === "dark"
                    ? "light"
                    : "dark";

            applyTheme();
            updateThemeAction();

            if (themeBtn) {
                themeBtn.title =
                    "Open Settings";
            }
        }
    );

    themeRow.appendChild(themeInfo);
    themeRow.appendChild(themeAction);

    appearanceSection.appendChild(
        appearanceTitle
    );

    appearanceSection.appendChild(
        themeRow
    );

const accentRow =
    document.createElement("div");

accentRow.className =
    "personal-ai-settings-row";

const accentInfo =
    document.createElement("div");

accentInfo.className =
    "personal-ai-settings-row-main";

const accentName =
    document.createElement("div");

accentName.className =
    "personal-ai-settings-row-title";

accentName.innerHTML = `
    <svg class="settings-row-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3s6 6.6 6 11a6 6 0 0 1-12 0c0-4.4 6-11 6-11Z"/></svg>
    <span>Accent Color</span>
`;

const accentSubtitle =
    document.createElement("div");

accentSubtitle.className =
    "personal-ai-settings-row-subtitle";

accentSubtitle.textContent =
    "Choose your preferred accent color.";

accentInfo.appendChild(accentName);
accentInfo.appendChild(accentSubtitle);

const accentColors =
    document.createElement("div");

accentColors.style.display =
    "flex";

accentColors.style.alignItems =
    "center";

accentColors.style.gap =
    "7px";

accentColors.style.flexWrap =
    "wrap";


const colors = [
    "#ffffff",
    "#3b82f6",
    "#8b5cf6",
    "#22c55e",
    "#f97316"
];


colors.forEach(color => {

    const colorButton =
        document.createElement("button");

    colorButton.type = "button";

    colorButton.style.width =
        "26px";

    colorButton.style.height =
        "26px";

    colorButton.style.padding =
        "0";

    colorButton.style.borderRadius =
        "50%";

    colorButton.style.background =
        color;

    colorButton.style.border =
        currentAccent === color
            ? "2px solid var(--text)"
            : "2px solid transparent";

    colorButton.style.cursor =
        "pointer";

    colorButton.title =
        color;

    colorButton.classList.add(
        "personal-ai-accent-color"
    );

    colorButton.dataset.color =
        color;

    colorButton.addEventListener(
        "click",
        () => {

            currentAccent =
                color;

            applyAccent();

            document
                .querySelectorAll(
                    ".personal-ai-accent-color"
                )
                .forEach(button => {

                    button.style.border =
                        button.dataset.color ===
                        currentAccent
                            ? "2px solid var(--text)"
                            : "2px solid transparent";
                });

            customColor.value =
                currentAccent;
        }
    );

    accentColors.appendChild(
        colorButton
    );
});


/* =========================
   CUSTOM COLOR
   ========================= */

const customColor =
    document.createElement("input");

customColor.type =
    "color";

customColor.value =
    /^#[0-9A-Fa-f]{6}$/.test(currentAccent)
        ? currentAccent
        : "#ffffff";

customColor.title =
    "Custom Accent Color";

customColor.style.width =
    "30px";

customColor.style.height =
    "30px";

customColor.style.padding =
    "0";

customColor.style.border =
    "2px solid var(--text)";

customColor.style.borderRadius =
    "50%";

customColor.style.cursor =
    "pointer";

customColor.addEventListener(
    "input",
    () => {

        currentAccent =
            customColor.value;

        applyAccent();

        document
            .querySelectorAll(
                ".personal-ai-accent-color"
            )
            .forEach(button => {

                button.style.border =
                    "2px solid transparent";
            });
    }
);

accentColors.appendChild(
    customColor
);

accentRow.appendChild(
    accentInfo
);

accentRow.appendChild(
    accentColors
);

appearanceSection.appendChild(
    accentRow
);
const fontSizeRow =
    document.createElement("div");

fontSizeRow.className =
    "personal-ai-settings-row";

const fontSizeInfo =
    document.createElement("div");

fontSizeInfo.className =
    "personal-ai-settings-row-main";

const fontSizeName =
    document.createElement("div");

fontSizeName.className =
    "personal-ai-settings-row-title";

fontSizeName.innerHTML = `
    <svg class="settings-row-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20 9 4l5 16"/><path d="M6.6 14h4.8"/></svg>
    <span>Font Size</span>
`;

const fontSizeSubtitle =
    document.createElement("div");

fontSizeSubtitle.className =
    "personal-ai-settings-row-subtitle";

fontSizeSubtitle.textContent =
    "Choose your preferred text size.";

fontSizeInfo.appendChild(fontSizeName);
fontSizeInfo.appendChild(fontSizeSubtitle);

const fontSizeAction =
    document.createElement("button");

fontSizeAction.type = "button";

fontSizeAction.className =
    "personal-ai-settings-action";

const updateFontSizeAction =
    () => {
        const labels = {
            small: "Small",
            medium: "Medium",
            large: "Large"
        };

        fontSizeAction.textContent =
            labels[currentFontSize];
    };

updateFontSizeAction();

fontSizeAction.addEventListener(
    "click",
    () => {
        if (currentFontSize === "small") {
            currentFontSize = "medium";
        } else if (
            currentFontSize === "medium"
        ) {
            currentFontSize = "large";
        } else {
            currentFontSize = "small";
        }

        localStorage.setItem(
            "personalAI_fontSize",
            currentFontSize
        );
        applyFontSize();
        updateFontSizeAction();
    }
);

fontSizeRow.appendChild(fontSizeInfo);
fontSizeRow.appendChild(fontSizeAction);

appearanceSection.appendChild(
    fontSizeRow
);

    const chatSection =
        document.createElement("div");

    chatSection.className =
        "personal-ai-settings-section";

    const chatTitle =
        document.createElement("div");

    chatTitle.className =
        "personal-ai-settings-section-title";

    chatTitle.textContent =
        "Chat";

    const timestampRow =
        document.createElement("div");

    timestampRow.className =
        "personal-ai-settings-row";

    const timestampInfo =
        document.createElement("div");

    timestampInfo.className =
        "personal-ai-settings-row-main";

    const timestampName =
        document.createElement("div");

    timestampName.className =
        "personal-ai-settings-row-title";

    timestampName.innerHTML = `
        <svg class="settings-row-icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/></svg>
        <span>Message Timestamp</span>
    `;

    const timestampSubtitle =
        document.createElement("div");

    timestampSubtitle.className =
        "personal-ai-settings-row-subtitle";

    timestampSubtitle.textContent =
        "Show or hide message date and time.";

    timestampInfo.appendChild(
        timestampName
    );

    timestampInfo.appendChild(
        timestampSubtitle
    );

    const timestampAction =
        document.createElement("button");

    timestampAction.type = "button";
    timestampAction.className =
        "personal-ai-settings-action";

    const updateTimestampAction =
        () => {
            timestampAction.textContent =
                messageTimestampEnabled
                    ? "On"
                    : "Off";
        };

    updateTimestampAction();

    timestampAction.addEventListener(
        "click",
        () => {

            messageTimestampEnabled =
                !messageTimestampEnabled;

            localStorage.setItem(
                "personalAI_messageTimestamp",
                String(
                    messageTimestampEnabled
                )
            );

            applyMessageTimestampSetting();
            updateTimestampAction();
        }
    );

    timestampRow.appendChild(
        timestampInfo
    );

    timestampRow.appendChild(
        timestampAction
    );
const enterRow =
    document.createElement("div");

enterRow.className =
    "personal-ai-settings-row";

const enterInfo =
    document.createElement("div");

enterInfo.className =
    "personal-ai-settings-row-main";

const enterName =
    document.createElement("div");

enterName.className =
    "personal-ai-settings-row-title";

enterName.innerHTML = `
    <svg class="settings-row-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 6v6a4 4 0 0 1-4 4H6"/><path d="m10 12-4 4 4 4"/></svg>
    <span>Enter to Send</span>
`;

const enterSubtitle =
    document.createElement("div");

enterSubtitle.className =
    "personal-ai-settings-row-subtitle";

enterSubtitle.textContent =
    "Press Enter to send, Shift + Enter for a new line.";

enterInfo.appendChild(enterName);
enterInfo.appendChild(enterSubtitle);

const enterAction =
    document.createElement("button");

enterAction.type = "button";
enterAction.className =
    "personal-ai-settings-action";

const updateEnterAction =
    () => {
        enterAction.textContent =
            enterToSendEnabled
                ? "On"
                : "Off";
    };

updateEnterAction();

enterAction.addEventListener(
    "click",
    () => {

        enterToSendEnabled =
            !enterToSendEnabled;

        localStorage.setItem(
            "personalAI_enterToSend",
            String(
                enterToSendEnabled
            )
        );

        updateEnterAction();
    }
);

enterRow.appendChild(enterInfo);
enterRow.appendChild(enterAction);

chatSection.appendChild(enterRow);
    chatSection.appendChild(chatTitle);
    chatSection.appendChild(timestampRow);

  const autoScrollRow =
    document.createElement("div");

autoScrollRow.className =
    "personal-ai-settings-row";

const autoScrollInfo =
    document.createElement("div");

autoScrollInfo.className =
    "personal-ai-settings-row-main";

const autoScrollName =
    document.createElement("div");

autoScrollName.className =
    "personal-ai-settings-row-title";

autoScrollName.innerHTML = `
    <svg class="settings-row-icon" viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 8h6M9 12h6"/><path d="M12 15v4M10 17.5l2 2 2-2"/></svg>
    <span>Auto Scroll</span>
`;

const autoScrollSubtitle =
    document.createElement("div");

autoScrollSubtitle.className =
    "personal-ai-settings-row-subtitle";

autoScrollSubtitle.textContent =
    "Automatically scroll to the latest message.";

autoScrollInfo.appendChild(
    autoScrollName
);

autoScrollInfo.appendChild(
    autoScrollSubtitle
);

const autoScrollAction =
    document.createElement("button");

autoScrollAction.type = "button";

autoScrollAction.className =
    "personal-ai-settings-action";

const updateAutoScrollAction =
    () => {
        autoScrollAction.textContent =
            autoScrollEnabled
                ? "On"
                : "Off";
    };

updateAutoScrollAction();

autoScrollAction.addEventListener(
    "click",
    () => {

        autoScrollEnabled =
            !autoScrollEnabled;

        localStorage.setItem(
            "personalAI_autoScroll",
            String(autoScrollEnabled)
        );

        updateAutoScrollAction();
    }
);

autoScrollRow.appendChild(
    autoScrollInfo
);

autoScrollRow.appendChild(
    autoScrollAction
);

chatSection.appendChild(
    autoScrollRow
);  
const notificationsRow =
    document.createElement("div");

notificationsRow.className =
    "personal-ai-settings-row";

const notificationsInfo =
    document.createElement("div");

notificationsInfo.className =
    "personal-ai-settings-row-main";

const notificationsName =
    document.createElement("div");

notificationsName.className =
    "personal-ai-settings-row-title";

notificationsName.innerHTML = `
    <svg class="settings-row-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M18 9a6 6 0 0 0-12 0c0 6-2.5 7-2.5 7h17S18 15 18 9Z"/><path d="M10 20a2.2 2.2 0 0 0 4 0"/></svg>
    <span>Notifications</span>
`;

const notificationsSubtitle =
    document.createElement("div");

notificationsSubtitle.className =
    "personal-ai-settings-row-subtitle";

notificationsSubtitle.textContent =
    "Show a notification when an AI reply is ready.";

notificationsInfo.appendChild(
    notificationsName
);

notificationsInfo.appendChild(
    notificationsSubtitle
);

const notificationsAction =
    document.createElement("button");

notificationsAction.type = "button";

notificationsAction.className =
    "personal-ai-settings-action";

const updateNotificationsAction =
    () => {
        notificationsAction.textContent =
            notificationsEnabled
                ? "On"
                : "Off";
    };

updateNotificationsAction();

notificationsAction.addEventListener(
    "click",
    async () => {

        notificationsEnabled =
            !notificationsEnabled;

        localStorage.setItem(
            "personalAI_notifications",
            String(
                notificationsEnabled
            )
        );

        if (notificationsEnabled) {
            await requestNotificationPermission();
        }

        updateNotificationsAction();
    }
);

notificationsRow.appendChild(
    notificationsInfo
);

notificationsRow.appendChild(
    notificationsAction
);

chatSection.appendChild(
    notificationsRow
);

const privateModeRow =
    document.createElement("div");

privateModeRow.className =
    "personal-ai-settings-row";

const privateModeInfo =
    document.createElement("div");

privateModeInfo.className =
    "personal-ai-settings-row-main";

const privateModeName =
    document.createElement("div");

privateModeName.className =
    "personal-ai-settings-row-title";

privateModeName.innerHTML = `
    <svg class="settings-row-icon" viewBox="0 0 24 24" aria-hidden="true">
        <rect x="5" y="10" width="14" height="11" rx="2"/>
        <path d="M8 10V7a4 4 0 0 1 8 0v3"/>
    </svg>
    <span>Private Mode</span>
`;

const privateModeSubtitle =
    document.createElement("div");

privateModeSubtitle.className =
    "personal-ai-settings-row-subtitle";

privateModeSubtitle.textContent =
    "Don't save new messages to chat history.";

privateModeInfo.appendChild(
    privateModeName
);

privateModeInfo.appendChild(
    privateModeSubtitle
);

const privateModeAction =
    document.createElement("button");

privateModeAction.type = "button";

privateModeAction.className =
    "personal-ai-settings-action";

const updatePrivateModeAction =
    () => {

        privateModeAction.textContent =
            privateModeEnabled
                ? "On"
                : "Off";
    };

updatePrivateModeAction();

privateModeAction.addEventListener(
    "click",
    () => {

        privateModeEnabled =
            !privateModeEnabled;

        localStorage.setItem(
            "personalAI_privateMode",
            String(privateModeEnabled)
        );

        updatePrivateModeAction();
        updatePrivateModeButton();

        if (privateModeEnabled) {
            setCurrentChat(null);

            conversationHistory = [];


            renderMessages(null);
        }
    }
);

privateModeRow.appendChild(
    privateModeInfo
);

privateModeRow.appendChild(
    privateModeAction
);

chatSection.appendChild(
    privateModeRow
);

const webSearchRow =
    document.createElement("div");

webSearchRow.className =
    "personal-ai-settings-row";

const webSearchInfo =
    document.createElement("div");

webSearchInfo.className =
    "personal-ai-settings-row-main";

const webSearchName =
    document.createElement("div");

webSearchName.className =
    "personal-ai-settings-row-title";

webSearchName.innerHTML = `
    <svg class="settings-row-icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></svg>
    <span>Web Search</span>
`;

const webSearchSubtitle =
    document.createElement("div");

webSearchSubtitle.className =
    "personal-ai-settings-row-subtitle";

webSearchSubtitle.textContent =
    "Search the web for up-to-date information.";

webSearchInfo.appendChild(
    webSearchName
);

webSearchInfo.appendChild(
    webSearchSubtitle
);

const webSearchAction =
    document.createElement("button");

webSearchAction.type = "button";

webSearchAction.className =
    "personal-ai-settings-action";

const updateWebSearchAction =
    () => {
        webSearchAction.textContent =
            webSearchEnabled
                ? "On"
                : "Off";
    };

updateWebSearchAction();

webSearchAction.addEventListener(
    "click",
    () => {

        webSearchEnabled =
            !webSearchEnabled;

        localStorage.setItem(
            "personalAI_webSearch",
            String(webSearchEnabled)
        );

        updateWebSearchAction();

        if (typeof updateWebSearchButton === "function") {
            updateWebSearchButton();
        }
    }
);

webSearchRow.appendChild(
    webSearchInfo
);

webSearchRow.appendChild(
    webSearchAction
);

chatSection.appendChild(
    webSearchRow
);

    /* PHASE 4 — Voice Replies: read AI replies aloud
       automatically (browser speech, free). One row in
       the existing style; nothing else here moves. */
    const voiceRow =
        document.createElement("div");

    voiceRow.className =
        "personal-ai-settings-row";

    const voiceInfo =
        document.createElement("div");

    voiceInfo.className =
        "personal-ai-settings-row-main";

    const voiceName =
        document.createElement("div");

    voiceName.className =
        "personal-ai-settings-row-title";

    voiceName.innerHTML = `
        <svg class="settings-row-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5v5h3.5L12 19V5L7.5 9.5Z"/><path d="M16 9a4.5 4.5 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11"/></svg>
        <span>Voice Replies</span>
    `;

    const voiceSubtitle =
        document.createElement("div");

    voiceSubtitle.className =
        "personal-ai-settings-row-subtitle";

    voiceSubtitle.textContent =
        "Read AI replies aloud automatically.";

    voiceInfo.appendChild(voiceName);
    voiceInfo.appendChild(voiceSubtitle);

    const voiceAction =
        document.createElement("button");

    voiceAction.type = "button";

    voiceAction.className =
        "personal-ai-settings-action";

    const updateVoiceAction =
        () => {
            voiceAction.textContent =
                autoReadEnabled
                    ? "On"
                    : "Off";
        };

    updateVoiceAction();

    voiceAction.addEventListener(
        "click",
        () => {
            autoReadEnabled =
                !autoReadEnabled;

            localStorage.setItem(
                "personalAI_autoRead",
                String(autoReadEnabled)
            );

            updateVoiceAction();
        }
    );

    voiceRow.appendChild(voiceInfo);
    voiceRow.appendChild(voiceAction);

    chatSection.appendChild(voiceRow);

    const creativityRow =
        document.createElement("div");

    creativityRow.className =
        "personal-ai-settings-row";

    const creativityInfo =
        document.createElement("div");

    creativityInfo.className =
        "personal-ai-settings-row-main";

    const creativityName =
        document.createElement("div");

    creativityName.className =
        "personal-ai-settings-row-title";

    creativityName.innerHTML = `
        <svg class="settings-row-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.5 13.7 8l4.6 1.7-4.6 1.7L12 16l-1.7-4.6L5.7 9.7 10.3 8Z"/><path d="M18.5 15.5l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8Z"/></svg>
        <span>Creativity</span>
    `;

    const creativitySubtitle =
        document.createElement("div");

    creativitySubtitle.className =
        "personal-ai-settings-row-subtitle";

    creativitySubtitle.textContent =
        "Higher values give more creative, varied answers.";

    creativityInfo.appendChild(creativityName);
    creativityInfo.appendChild(creativitySubtitle);

    const creativityAction =
        document.createElement("div");

    creativityAction.className =
        "personal-ai-settings-range";

    const creativitySlider =
        document.createElement("input");

    creativitySlider.type = "range";
    creativitySlider.min = "0";
    creativitySlider.max = "100";
    creativitySlider.step = "5";
    creativitySlider.value = String(currentCreativity);
    creativitySlider.setAttribute(
        "aria-label",
        "Creativity"
    );

    const creativityValue =
        document.createElement("span");

    creativityValue.className =
        "personal-ai-settings-range-value";

    const updateCreativityValue =
        () => {
            creativityValue.textContent =
                String(currentCreativity) + "%";
        };

    updateCreativityValue();

    creativitySlider.addEventListener(
        "input",
        () => {
            currentCreativity = parseInt(
                creativitySlider.value,
                10
            ) || 0;

            localStorage.setItem(
                "personalAI_creativity",
                String(currentCreativity)
            );

            updateCreativityValue();
        }
    );

    creativityAction.appendChild(creativitySlider);
    creativityAction.appendChild(creativityValue);

    creativityRow.appendChild(creativityInfo);
    creativityRow.appendChild(creativityAction);

    chatSection.appendChild(creativityRow);

    const answerLengthRow =
        document.createElement("div");

    answerLengthRow.className =
        "personal-ai-settings-row";

    const answerLengthInfo =
        document.createElement("div");

    answerLengthInfo.className =
        "personal-ai-settings-row-main";

    const answerLengthName =
        document.createElement("div");

    answerLengthName.className =
        "personal-ai-settings-row-title";

    answerLengthName.innerHTML = `
        <svg class="settings-row-icon" viewBox="0 0 24 24" aria-hidden="true"><rect x="2.5" y="9" width="19" height="7" rx="1.5"/><path d="M7 9v3M11 9v3M15 9v3"/></svg>
        <span>Answer Length</span>
    `;

    const answerLengthSubtitle =
        document.createElement("div");

    answerLengthSubtitle.className =
        "personal-ai-settings-row-subtitle";

    answerLengthSubtitle.textContent =
        "Short, Medium or Long answers.";

    answerLengthInfo.appendChild(answerLengthName);
    answerLengthInfo.appendChild(answerLengthSubtitle);

    const answerLengthAction =
        document.createElement("button");

    answerLengthAction.type = "button";
    answerLengthAction.className =
        "personal-ai-settings-action";

    const updateAnswerLengthAction =
        () => {
            const labels = {
                short: "Short",
                medium: "Medium",
                long: "Long",
            };

            answerLengthAction.textContent =
                labels[currentAnswerLength];
        };

    updateAnswerLengthAction();

    answerLengthAction.addEventListener(
        "click",
        () => {
            if (currentAnswerLength === "short") {
                currentAnswerLength = "medium";
            } else if (
                currentAnswerLength === "medium"
            ) {
                currentAnswerLength = "long";
            } else {
                currentAnswerLength = "short";
            }

            localStorage.setItem(
                "personalAI_answerLength",
                currentAnswerLength
            );

            updateAnswerLengthAction();
        }
    );

    answerLengthRow.appendChild(answerLengthInfo);
    answerLengthRow.appendChild(answerLengthAction);

    chatSection.appendChild(answerLengthRow);

    /* -----------------------------------------
       PHASE 3 — AI PERSONALITY SECTION
       Persona picker + custom instructions.
       ----------------------------------------- */

    const personalitySection =
        document.createElement("div");

    personalitySection.className =
        "personal-ai-settings-section";

    const personalityTitle =
        document.createElement("div");

    personalityTitle.className =
        "personal-ai-settings-section-title";

    personalityTitle.textContent =
        "AI Personality";

    personalitySection.appendChild(
        personalityTitle
    );

    const personaRow =
        document.createElement("div");

    personaRow.className =
        "personal-ai-settings-row";

    const personaInfo =
        document.createElement("div");

    personaInfo.className =
        "personal-ai-settings-row-main";

    const personaName =
        document.createElement("div");

    personaName.className =
        "personal-ai-settings-row-title";

    personaName.innerHTML = `
        <svg class="settings-row-icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M8.5 14.5c.8 1 2 1.5 3.5 1.5s2.7-.5 3.5-1.5"/><path d="M9 9.6h.01M15 9.6h.01"/></svg>
        <span>Persona</span>
    `;

    const personaSubtitle =
        document.createElement("div");

    personaSubtitle.className =
        "personal-ai-settings-row-subtitle";

    personaSubtitle.textContent =
        "How the AI talks to you.";

    personaInfo.appendChild(personaName);
    personaInfo.appendChild(personaSubtitle);

    const personaSelect =
        document.createElement("select");

    personaSelect.className =
        "personal-ai-settings-input";
    personaSelect.style.width = "auto";
    personaSelect.style.marginTop = "0";
    personaSelect.setAttribute(
        "aria-label",
        "Persona"
    );

    PERSONAS.forEach(persona => {
        const option =
            document.createElement("option");
        option.value = persona.id;
        option.textContent = persona.label;
        personaSelect.appendChild(option);
    });

    personaSelect.value = currentPersona;

    personaSelect.addEventListener(
        "change",
        () => {
            currentPersona =
                personaSelect.value || "default";

            localStorage.setItem(
                "personalAI_persona",
                currentPersona
            );
        }
    );

    personaRow.appendChild(personaInfo);
    personaRow.appendChild(personaSelect);

    personalitySection.appendChild(personaRow);

    const instructionsRow =
        document.createElement("div");

    instructionsRow.className =
        "personal-ai-settings-row " +
        "personal-ai-settings-full-row";

    const instructionsInfo =
        document.createElement("div");

    instructionsInfo.className =
        "personal-ai-settings-row-main";

    const instructionsName =
        document.createElement("div");

    instructionsName.className =
        "personal-ai-settings-row-title";

    instructionsName.innerHTML = `
        <svg class="settings-row-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9Z"/><path d="M14 3v6h6"/><path d="M9 14h6M9 17.5h4"/></svg>
        <span>Custom Instructions</span>
    `;

    const instructionsSubtitle =
        document.createElement("div");

    instructionsSubtitle.className =
        "personal-ai-settings-row-subtitle";

    instructionsSubtitle.textContent =
        "Always followed — e.g. “always answer in Bengali”. " +
        "Works together with the persona.";

    instructionsInfo.appendChild(instructionsName);
    instructionsInfo.appendChild(instructionsSubtitle);

    const instructionsInput =
        document.createElement("textarea");

    instructionsInput.className =
        "personal-ai-settings-input " +
        "personal-ai-settings-textarea";

    instructionsInput.placeholder =
        "e.g. Always answer in Bengali, keep answers short";

    instructionsInput.value =
        customInstructions;

    instructionsInput.setAttribute(
        "aria-label",
        "Custom instructions"
    );

    instructionsInput.addEventListener(
        "input",
        () => {
            customInstructions =
                instructionsInput.value;

            localStorage.setItem(
                "personalAI_customInstructions",
                customInstructions
            );
        }
    );

    instructionsRow.appendChild(instructionsInfo);
    instructionsRow.appendChild(instructionsInput);

    personalitySection.appendChild(instructionsRow);

const accountSection =
    document.createElement("div");

accountSection.className =
    "personal-ai-settings-section";

const accountTitle =
    document.createElement("div");

accountTitle.className =
    "personal-ai-settings-section-title";

accountTitle.textContent =
    "Account";

const accountRow =
    document.createElement("div");

accountRow.className =
    "personal-ai-settings-row";

const accountMain =
    document.createElement("div");

accountMain.className =
    "personal-ai-settings-row-main";

const accountRowTitle =
    document.createElement("div");

accountRowTitle.className =
    "personal-ai-settings-row-title";

accountRowTitle.innerHTML = `
    <svg class="settings-row-icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4.5 21a7.5 7.5 0 0 1 15 0"/></svg>
    <span>Account</span>
`;

const accountRowSubtitle =
    document.createElement("div");

accountRowSubtitle.className =
    "personal-ai-settings-row-subtitle";

accountRowSubtitle.textContent =
    "You are currently logged in.";

accountMain.appendChild(accountRowTitle);
accountMain.appendChild(accountRowSubtitle);

const accountLogout =
    document.createElement("button");

accountLogout.className =
    "personal-ai-settings-action";

accountLogout.innerHTML = `
    <svg class="settings-row-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="m16 17 5-5-5-5M21 12H9"/></svg>
    <span>Logout</span>
`;

accountLogout.addEventListener(
    "click",
    () => {
        const confirmed =
            window.confirm(
                "Are you sure you want to logout?"
            );

        if (!confirmed) {
            return;
        }

        doLogout();
    }
);

accountRow.appendChild(accountMain);
accountRow.appendChild(accountLogout);

accountSection.appendChild(accountTitle);
accountSection.appendChild(accountRow);

/* Change password: current + new, saved to the local .env
   file. The live site on Render needs its PASSWORD env var
   updated by hand too — the status line says so. */
const passwordBox =
    document.createElement("div");

passwordBox.style.marginTop = "7px";

const newPasswordInput =
    document.createElement("input");

newPasswordInput.type = "password";
newPasswordInput.placeholder =
    "নতুন password (কমপক্ষে ৪ অক্ষর)";
newPasswordInput.className =
    "personal-ai-settings-input";
newPasswordInput.autocomplete = "new-password";

const changePasswordBtn =
    document.createElement("button");

changePasswordBtn.className =
    "personal-ai-settings-action";
changePasswordBtn.style.marginTop = "7px";
changePasswordBtn.textContent =
    "Change Password";

const passwordStatus =
    document.createElement("div");

passwordStatus.className =
    "personal-ai-settings-row-subtitle";
passwordStatus.style.marginTop = "7px";
passwordStatus.textContent =
    "Render-এর live সাইটের PASSWORD env var-টাও "
    + "আলাদা করে বদলাতে হবে।";

changePasswordBtn.addEventListener(
    "click",
    async () => {
        const next = newPasswordInput.value;

        if (!next) {
            passwordStatus.textContent =
                "নতুন password লেখো।";
            return;
        }

        passwordStatus.textContent = "বদলানো হচ্ছে…";
        changePasswordBtn.disabled = true;

        try {
            const formData = new FormData();

            formData.append("new_password", next);

            const result = await apiRequest(
                "/change-password",
                {
                    method: "POST",
                    body: formData,
                }
            );

            passwordStatus.textContent =
                (result && result.message) ||
                "Password বদলে গেছে।";

            newPasswordInput.value = "";
        } catch (error) {
            passwordStatus.textContent =
                (error && error.message) ||
                "Password বদলানো যায়নি।";
        } finally {
            changePasswordBtn.disabled = false;
        }
    }
);

passwordBox.appendChild(newPasswordInput);
passwordBox.appendChild(changePasswordBtn);
passwordBox.appendChild(passwordStatus);

accountSection.appendChild(passwordBox);

/* =========================================================
   ABOUT APP
   ========================================================= */

const aboutSection =
    document.createElement("div");

aboutSection.className =
    "personal-ai-settings-section personal-ai-about-section";

const aboutTitle =
    document.createElement("div");

aboutTitle.className =
    "personal-ai-settings-section-title";
aboutTitle.textContent = "About";

const aboutRow =
    document.createElement("div");

aboutRow.className =
    "personal-ai-settings-row";

const aboutMain =
    document.createElement("div");

aboutMain.className =
    "personal-ai-settings-row-main";

const aboutRowTitle =
    document.createElement("div");

aboutRowTitle.className =
    "personal-ai-settings-row-title";
aboutRowTitle.innerHTML = `
    <svg class="settings-row-icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 7.5h.01"/></svg>
    <span>About App</span>
`;

const aboutRowSubtitle =
    document.createElement("div");

aboutRowSubtitle.className =
    "personal-ai-settings-row-subtitle";
aboutRowSubtitle.textContent =
    "App information and version details.";

aboutMain.appendChild(aboutRowTitle);
aboutMain.appendChild(aboutRowSubtitle);

const aboutAction =
    document.createElement("button");

aboutAction.type = "button";
aboutAction.className =
    "personal-ai-settings-action";
aboutAction.textContent = "View";

aboutAction.addEventListener(
    "click",
    () => {

        const existingAbout =
            document.getElementById(
                "personal-ai-about-overlay"
            );

        if (existingAbout) {
            existingAbout.remove();
        }

        const aboutOverlay =
            document.createElement("div");

        aboutOverlay.id =
            "personal-ai-about-overlay";
        aboutOverlay.className =
            "personal-ai-about-overlay";

        const aboutCard =
            document.createElement("div");
        aboutCard.className =
            "personal-ai-about-card";

        const aboutHead =
            document.createElement("div");
        aboutHead.className =
            "personal-ai-about-head";

        const aboutHeading =
            document.createElement("div");
        aboutHeading.className =
            "personal-ai-about-heading";
        aboutHeading.innerHTML = `
            <svg class="settings-row-icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 7.5h.01"/></svg>
            <span>About MS GPT</span>
        `;

        const aboutClose =
            document.createElement("button");
        aboutClose.type = "button";
        aboutClose.className =
            "personal-ai-about-close";
        aboutClose.textContent = "✕";
        aboutClose.title = "Close";

        const closeAbout =
            () => aboutOverlay.remove();

        aboutClose.addEventListener(
            "click",
            closeAbout
        );

        aboutOverlay.addEventListener(
            "click",
            event => {
                if (event.target === aboutOverlay) {
                    closeAbout();
                }
            }
        );

        aboutHead.appendChild(aboutHeading);
        aboutHead.appendChild(aboutClose);

        const aboutBrand =
            document.createElement("div");
        aboutBrand.className =
            "personal-ai-about-brand";
        aboutBrand.textContent = "MS GPT";

        const aboutSubtitle =
            document.createElement("div");
        aboutSubtitle.className =
            "personal-ai-about-subtitle";
        aboutSubtitle.textContent =
            "Your Personal AI Assistant";

        const aboutDetails =
            document.createElement("div");
        aboutDetails.className =
            "personal-ai-about-details";

        const aboutVersion =
            document.createElement("div");
        aboutVersion.innerHTML =
            "<span><svg class='settings-row-icon' viewBox='0 0 24 24' aria-hidden='true'><path d='m12 3 9 5-9 5-9-5Z'/><path d='m3 8 9 5 9-5'/><path d='M12 13v8'/></svg> App Version</span><strong>v1.0.0</strong>";

        const aboutDeveloper =
            document.createElement("div");
        aboutDeveloper.innerHTML =
            "<span><svg class='settings-row-icon' viewBox='0 0 24 24' aria-hidden='true'><path d='m8 8-4 4 4 4M16 8l4 4-4 4'/></svg> Developer</span><strong>Mesbaul Islam</strong>";

        const aboutCopyright =
            document.createElement("div");
        aboutCopyright.innerHTML =
            "<span>©️ Copyright</span><strong>© 2026 MS GPT. All rights reserved.</strong>";

        aboutDetails.appendChild(aboutVersion);
        aboutDetails.appendChild(aboutDeveloper);
        aboutDetails.appendChild(aboutCopyright);

        aboutCard.appendChild(aboutHead);
        aboutCard.appendChild(aboutBrand);
        aboutCard.appendChild(aboutSubtitle);
        aboutCard.appendChild(aboutDetails);

        aboutOverlay.appendChild(aboutCard);
        document.body.appendChild(aboutOverlay);

        aboutClose.focus();
    }
);

aboutRow.appendChild(aboutMain);
aboutRow.appendChild(aboutAction);

aboutSection.appendChild(aboutTitle);
aboutSection.appendChild(aboutRow);

    panel.appendChild(head);
    panel.appendChild(appearanceSection);
    panel.appendChild(chatSection);
    panel.appendChild(personalitySection);
    panel.appendChild(accountSection);
    panel.appendChild(buildProvidersSection());
    panel.appendChild(aboutSection);

    settingsPanel.appendChild(panel);

    settingsPanel.addEventListener(
        "click",
        closeSettingsPanel
    );

    document.body.appendChild(
        settingsPanel
    );

    document.body.style.overflow =
        "hidden";

    closeBtn.focus();

    if (scrollToTitle) {
        panel
            .querySelectorAll(
                ".personal-ai-settings-section-title"
            )
            .forEach(sectionTitle => {
                if (
                    sectionTitle.textContent.trim() ===
                    scrollToTitle
                ) {
                    sectionTitle.scrollIntoView({
                        behavior: "smooth",
                        block: "start"
                    });
                }
            });
    }
}


/* Phase 7: the sidebar Settings button is gone — Settings now
   opens from the profile menu, which calls openSettingsPanel()
   directly. The guarded `themeBtn` const above stays harmless. */


document.addEventListener(
    "keydown",
    event => {

        if (
            event.key === "Escape" &&
            settingsPanel
        ) {
            closeSettingsPanel();
        }
    }
);


/* =========================================================
   BASIC HELPERS
   ========================================================= */

function showApp() {

    if (loginScreen) {
        loginScreen.style.display = "none";
    }

    if (app) {
        app.style.display = "flex";
    }
}


function showLogin() {

    if (loginScreen) {
        loginScreen.style.display = "flex";
    }

    if (app) {
        app.style.display = "none";
    }
}


/* =========================================================
   LOGOUT
   ========================================================= */
/* Phase 7: the sidebar Logout button is gone — logout is a
   plain function now. The profile menu and the Settings →
   Account row both call doLogout(). */
async function doLogout() {

    try {

        await apiRequest(
            "/logout",
            {
                method: "POST"
            }
        );

    } catch (error) {

        console.error(
            "Logout failed:",
            error
        );
    }

    showLogin();

    currentChatId = null;

    conversationHistory = [];

    localStorage.removeItem(
        "personalAI_currentChat"
    );
}
/* =========================================================
   EXPORT CHAT
   ========================================================= */

/* Phase 7: export is a plain function now — the sidebar
   Export button is gone; the profile menu calls
   exportCurrentChat() directly. Same TXT download as before. */
function exportCurrentChat() {

    if (!conversationHistory.length) {
        alert("এই chat-এ কোনো message নেই।");
        return;
    }

    let text =
        "Personal AI Chat Export\n";

    text +=
        "========================\n\n";

    conversationHistory.forEach(
        message => {

            const role =
                message.role === "user"
                    ? "You"
                    : "Personal AI";

            text +=
                role + ":\n";

            text +=
                (message.content || "") +
                "\n\n";
        }
    );

    const blob =
        new Blob(
            [text],
            {
                type:
                    "text/plain;charset=utf-8"
            }
        );

    const url =
        URL.createObjectURL(blob);

    const link =
        document.createElement("a");

    link.href = url;

    link.download =
        "personal-ai-chat.txt";

    document.body.appendChild(link);

    link.click();

    link.remove();

    URL.revokeObjectURL(url);
}

    if (app) {
        app.style.display = "none";
    }



function cacheChats() {
    try {
        /* Private chats must never enter localStorage.
           Pending (not-yet-created) chats neither — they
           are empty by definition (Phase 4.2). */
        const cleanChats = chats
            .filter(
                chat =>
                    !String(chat.id).startsWith(
                        "private-"
                    ) &&
                    !String(chat.id).startsWith(
                        "pending-"
                    )
            )
            .map(chat => ({
                id: chat.id,
                title: chat.title,
                pinned: Number(chat.pinned) || 0,
                folder_id: chat.folder_id ?? null,
                messages: (chat.messages || []).map(item => ({
                    role: item.role,
                    content: item.content,
                    created_at:
                        item.created_at || null
                }))
            }));

        localStorage.setItem(
            "personalAI_chats",
            JSON.stringify(cleanChats)
        );

        if (
            currentChatId !== null &&
            currentChatId !== undefined &&
            !String(currentChatId).startsWith("private-")
        ) {
            localStorage.setItem(
                "personalAI_currentChat",
                String(currentChatId)
            );
        } else {
            localStorage.removeItem(
                "personalAI_currentChat"
            );
        }
    } catch (error) {
        console.error(
            "Local cache error:",
            error
        );
    }
}


function loadLocalChats() {
    try {
        const raw =
            localStorage.getItem(
                "personalAI_chats"
            );

        if (!raw) {
            return [];
        }

        const data =
            JSON.parse(raw);

        return Array.isArray(data)
            ? data.filter(
                chat =>
                    !String(chat.id).startsWith(
                        "private-"
                    )
            )
            : [];
    } catch (error) {
        console.error(
            "Local chat read error:",
            error
        );

        return [];
    }
}


function getCurrentChat() {
    return chats.find(
        chat =>
            String(chat.id) ===
            String(currentChatId)
    );
}


function setCurrentChat(id) {
    currentChatId =
        id === null || id === undefined
            ? null
            : String(id);

    if (
        currentChatId === null ||
        String(currentChatId).startsWith("private-") ||
        String(currentChatId).startsWith("pending-")
    ) {
        localStorage.removeItem(
            "personalAI_currentChat"
        );
    } else {
        localStorage.setItem(
            "personalAI_currentChat",
            currentChatId
        );
    }

    applyChatModel();
}


/* =========================================================
   API HELPER
   ========================================================= */
function showServerLoading() {
    const loader =
        document.getElementById("serverLoading");

    if (loader) {
        loader.style.display = "flex";
    }
}


function hideServerLoading() {
    const loader =
        document.getElementById("serverLoading");

    if (loader) {
        loader.style.display = "none";
    }
}
async function apiRequest(
    path,
    options = {}
) {
    let loadingTimer = null;

    try {
        const controller =
            new AbortController();

        const requestOptions = {
            credentials: "include",
            ...options,
            signal: controller.signal
        };

        loadingTimer = setTimeout(
            () => {
                showServerLoading();
            },
            2500
        );

        const response =
            await fetch(
                `${API_BASE}${path}`,
                requestOptions
            );

        clearTimeout(loadingTimer);
        hideServerLoading();

        let data = null;

        try {
            data = await response.json();
        } catch (error) {
            data = null;
        }

        if (!response.ok) {
            /* FastAPI validation errors come as
               data.detail = [{msg, loc, ...}]. Passing that
               array straight to Error shows the user only
               "[object Object]", so format it properly. */
            let message = null;

            if (data) {
                if (
                    typeof data.detail ===
                        "string"
                ) {
                    message = data.detail;
                } else if (
                    Array.isArray(data.detail)
                ) {
                    message = data.detail
                        .map(item =>
                            typeof item ===
                                "string"
                                ? item
                                : (
                                    item.msg ||
                                    JSON.stringify(
                                        item
                                    )
                                )
                        )
                        .join("; ");
                } else if (data.detail) {
                    message =
                        JSON.stringify(
                            data.detail
                        );
                } else if (data.message) {
                    message = data.message;
                }
            }

            if (!message) {
                message =
                    `Server error: ${response.status}`;
            }

            const error =
                new Error(message);

            error.status =
                response.status;

            throw error;
        }

        return data;

    } catch (error) {
        if (loadingTimer) {
            clearTimeout(loadingTimer);
        }

        hideServerLoading();

        throw error;
    }

    return data;
}


function makeFormData(values) {
    const formData =
        new FormData();

    Object.entries(values).forEach(
        ([key, value]) => {
            formData.append(
                key,
                value
            );
        }
    );

    return formData;
}


/* =========================================================
   DYNAMIC SIDEBAR UI
   ========================================================= */

function injectChatUIStyles() {
    if (
        document.getElementById(
            "personal-ai-v21-styles"
        )
    ) {
        return;
    }

    const style =
        document.createElement("style");

    style.id =
        "personal-ai-v21-styles";

    style.textContent = `
        .v21-chat-tools {
            display: flex;
            gap: 6px;
            margin: 8px 0;
        }

        .v21-chat-search {
            width: 100%;
            box-sizing: border-box;
            padding: 9px 10px;
            border-radius: 8px;
            border: 1px solid rgba(255,255,255,0.12);
            background: rgba(255,255,255,0.06);
            color: inherit;
            outline: none;
        }

        .v21-chat-search::placeholder {
            opacity: 0.6;
        }

        .v21-cloud-status {
            font-size: 11px;
            opacity: 0.65;
            padding: 2px 2px 7px;
        }

        .v21-chat-row {
            display: flex;
            align-items: stretch;
            gap: 4px;
            margin-bottom: 4px;
        }

        .v21-chat-row .history-item {
            flex: 1;
            min-width: 0;
        }

        .v21-chat-actions {
            display: flex;
            align-items: center;
            gap: 2px;
        }

        .v21-chat-action {
            border: 0;
            background: transparent;
            color: inherit;
            opacity: 0.6;
            cursor: pointer;
            border-radius: 6px;
            padding: 5px 6px;
            font-size: 12px;
        }

        .v21-chat-action:hover {
            opacity: 1;
            background: rgba(255,255,255,0.08);
        }

        .v21-empty-history {
            opacity: 0.55;
            font-size: 13px;
            text-align: center;
            padding: 14px 8px;
        }

        .folder-section {
            margin: 12px 12px 8px;
        }

        .folder-header {
            display: flex;
            align-items: center;
            justify-content: space-between;
            padding: 6px 8px;
            color: var(--text);
            font-size: 13px;
            font-weight: 600;
            opacity: 0.85;
        }

        .folder-add-btn {
            width: 28px;
            height: 28px;
            border: 1px solid var(--border);
            border-radius: 8px;
            background: var(--card);
            color: var(--text);
            font-size: 18px;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
        }

        .folder-list {
            display: flex;
            flex-direction: column;
            gap: 4px;
        }

        .folder-item {
            width: 100%;
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 8px;
            padding: 8px 10px;
            border: 1px solid transparent;
            border-radius: 9px;
            background: transparent;
            color: var(--text);
            cursor: pointer;
            box-sizing: border-box;
        }

        .folder-item:hover,
        .folder-item.active {
            background: var(--hover);
            border-color: var(--border);
        }

        .folder-item-name {
            flex: 1;
            min-width: 0;
            overflow: hidden;
            white-space: nowrap;
            text-overflow: ellipsis;
            text-align: left;
            font-size: 14px;
            border: 0;
            background: transparent;
            color: inherit;
            cursor: pointer;
            padding: 0;
        }

        .folder-item-actions {
            display: flex;
            align-items: center;
            gap: 2px;
            flex-shrink: 0;
        }

        .folder-action-btn {
            width: 26px;
            height: 26px;
            border: none;
            border-radius: 7px;
            background: transparent;
            color: var(--text);
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
            opacity: 0.7;
        }

        .folder-action-btn:hover {
            background: var(--hover);
            opacity: 1;
        }

        .personal-ai-folder-picker {
            position: fixed;
            z-index: 5000;
            width: 190px;
            max-height: 320px;
            overflow-y: auto;
            padding: 6px;
            box-sizing: border-box;
            background: var(--card);
            color: var(--text);
            border: 1px solid var(--border);
            border-radius: 12px;
            box-shadow: 0 12px 35px rgba(0,0,0,0.28);
        }

        .personal-ai-folder-picker-title {
            padding: 7px 9px;
            font-size: 12px;
            opacity: 0.65;
        }

        .personal-ai-folder-picker-item {
            width: 100%;
            padding: 9px 10px;
            border: 0;
            border-radius: 8px;
            background: transparent;
            color: var(--text);
            text-align: left;
            cursor: pointer;
            font-size: 13px;
        }

        .personal-ai-folder-picker-item:hover,
        .personal-ai-folder-picker-item.active {
            background: var(--hover);
        }

        .copy-message-btn {
            margin-top: 8px;
            padding: 5px 9px;

            border: 0;
            border-radius: 7px;

            background: rgba(255,255,255,0.07);
            color: inherit;

            font-size: 12px;
            cursor: pointer;

            opacity: 0.65;
            transition: 0.2s ease;
        }

        .copy-message-btn:hover {
            opacity: 1;
            background: rgba(255,255,255,0.12);
        }
        .ai-message-actions {
            display: flex;
            align-items: center;
            gap: 6px;
            margin-top: 8px;
        }

        .ai-message-actions button {
            margin-top: 0;
        }

        .regenerate-message-btn {
            padding: 5px 9px;
            border: 0;
            border-radius: 7px;
            background: rgba(255,255,255,0.07);
            color: inherit;
            font-size: 12px;
            cursor: pointer;
            opacity: 0.65;
            transition: 0.2s ease;
        }

        .regenerate-message-btn:hover {
            opacity: 1;
            background: rgba(255,255,255,0.12);
        }

        .regenerate-message-btn:disabled,
        .copy-message-btn:disabled {
            opacity: 0.4;
            cursor: not-allowed;
        }

        @media (max-width: 700px) {
            .regenerate-message-btn {
                padding: 7px 10px;
                font-size: 12px;
            }
        }
        @media (max-width: 700px) {
            .copy-message-btn {
                padding: 7px 10px;
                font-size: 12px;
            }
                }
        
        /* Thinking animation */
        .thinking-dots {
            display: inline-flex;
            align-items: center;
            gap: 4px;
            height: 18px;
        }

        .thinking-dots span {
            width: 6px;
            height: 6px;
            border-radius: 50%;
            background: currentColor;
            opacity: 0.35;
            animation: thinkingDot 1.2s infinite ease-in-out;
        }

        .thinking-dots span:nth-child(1) {
            animation-delay: 0s;
        }

        .thinking-dots span:nth-child(2) {
            animation-delay: 0.15s;
        }

        .thinking-dots span:nth-child(3) {
            animation-delay: 0.3s;
        }

        @keyframes thinkingDot {
            0%, 60%, 100% {
                transform: translateY(0);
                opacity: 0.3;
            }

            30% {
                transform: translateY(-4px);
                opacity: 1;
            }
        }


        /* Mobile sidebar polish */
        @media (max-width: 700px) {

            .sidebar {
                position: fixed !important;
                left: 0 !important;
                top: 0 !important;
                bottom: 0 !important;

                width: min(84vw, 320px) !important;
                max-width: 320px !important;

                transform: translateX(-105%) !important;
                transition: transform 0.25s ease !important;

                z-index: 1001 !important;

                box-shadow:
                    12px 0 35px rgba(0,0,0,0.22);
            }

            .sidebar.open {
                transform: translateX(0) !important;
            }

            .personal-ai-mobile-overlay {
                position: fixed;
                inset: 0;

                background: rgba(0,0,0,0.38);

                backdrop-filter: blur(2px);
                -webkit-backdrop-filter: blur(2px);

                opacity: 0;
                pointer-events: none;

                transition: opacity 0.25s ease;

                z-index: 1000;
            }

            .personal-ai-mobile-overlay.active {
                opacity: 1;
                pointer-events: auto;
            }

            body.personal-ai-sidebar-open {
                overflow: hidden;
                touch-action: none;
            }
        }

            .v21-chat-search {
                padding: 11px 12px;
                font-size: 14px;
            }

            .v21-chat-action {
                min-width: 34px;
                min-height: 34px;

                padding: 7px;
                font-size: 13px;
            }

            .v21-chat-row {
                gap: 6px;
            }
            .chat-image {
                max-width: 100%;
                max-height: 380px;
                border-radius: 12px;
            }

            .image-preview img {
                width: 100px;
                height: 100px;
            }

        .message-text {
    font-size: var(--chat-font-size) !important;
}

        /* PHASE 3 — suggested follow-up chips */
        .followup-chips {
            display: flex;
            flex-wrap: wrap;
            gap: 6px;
            margin-top: 10px;
        }

        .followup-chip {
            padding: 6px 11px;
            border: 1px solid var(--border);
            border-radius: 999px;
            background: transparent;
            color: var(--text);
            font-size: 12.5px;
            line-height: 1.4;
            cursor: pointer;
            text-align: left;
        }

        .followup-chip:hover {
            background: var(--hover);
            border-color: var(--accent);
        }

        .followup-dismiss {
            padding: 6px 9px;
            border: 1px solid transparent;
            border-radius: 999px;
            background: transparent;
            color: var(--text);
            font-size: 12px;
            cursor: pointer;
            opacity: 0.6;
        }

        .followup-dismiss:hover {
            opacity: 1;
            background: var(--hover);
        }
            
        `;

        document.head.appendChild(style);
    }

function setupChatTools() {
    injectChatUIStyles();

    if (!chatList) {
        return;
    }

    const parent =
        chatList.parentElement;

    if (!parent) {
        return;
    }

    if (
        document.getElementById(
            "v21-chat-tools"
        )
    ) {
        return;
    }

    const wrapper =
        document.createElement("div");

    wrapper.id =
        "v21-chat-tools";

    wrapper.className =
        "v21-chat-tools";

    const tools =
        document.createElement("div");

    tools.id =
        "v21-chat-tools-inner";

    searchInput =
        document.createElement("input");

    searchInput.className =
        "v21-chat-search";

    searchInput.placeholder =
        "Search chats...";

    searchInput.type =
        "search";

    searchInput.autocomplete =
        "off";

    tools.appendChild(
        searchInput
    );

    wrapper.appendChild(
        tools
    );

    parent.insertBefore(
        wrapper,
        chatList
    );

    let searchTimer = null;

    searchInput.addEventListener(
        "input",
        () => {
            clearTimeout(searchTimer);

            searchTimer =
                setTimeout(
                    () => {
                        searchChats(
                            searchInput.value
                        );
                    },
                    250
                );
        }
    );
}


/* =========================================================
   LOGIN
   ========================================================= */

if (loginForm) {

    loginForm.addEventListener(
        "submit",
        async event => {
            event.preventDefault();

            const username =
                loginUsername.value.trim();

            const password =
                loginPassword.value;

            if (!username || !password) {
                return;
            }

            loginBtn.disabled =
                true;

            loginBtn.textContent =
                "Logging in...";

            loginError.style.display =
                "none";

            try {

                const formData =
                    makeFormData({
                        username,
                        password
                    });

                const data =
                    await apiRequest(
                        "/login",
                        {
                            method: "POST",
                            body: formData
                        }
                    );

                if (!data.success) {
                    throw new Error(
                        data.message ||
                        "Login failed"
                    );
                }

                showApp();

                loginUsername.value =
                    "";

                loginPassword.value =
                    "";

                await loadFolders();
                await loadCloudChats();

            } catch (error) {

                console.error(error);

                loginError.textContent =
                    error.message ||
                    "Server-এর সাথে connection হচ্ছে না।";

                loginError.style.display =
                    "block";

            } finally {

                loginBtn.disabled =
                    false;

                loginBtn.textContent =
                    "Login";
            }
        }
    );
}


/* =========================================================
   CLOUD CHAT LOAD
   ========================================================= */

async function loadCloudChats() {

    try {

        const data =
            await apiRequest(
                "/chats"
            );

        chats =
            Array.isArray(data.chats)
                ? data.chats.map(chat => ({
                    id: chat.id,
                    title:
                        chat.title ||
                        "New Chat",
                    pinned:
                        Number(chat.pinned) || 0,
                    folder_id:
                        chat.folder_id ?? null,
                    /* Phase 4.2: server message count lets
                       the list hide empty chats. null when
                       the server did not send it (old
                       build) — never hide on unknown. */
                    message_count:
                        chat.message_count === undefined ||
                        chat.message_count === null
                            ? null
                            : Number(chat.message_count),
                    messages: []
                }))
                : [];

        cacheChats();

        renderChatList();

        /* Phase 3: show trashed chats in the sidebar. */
        loadTrash();

        /*
         * V1 local history migration.
         * Only migrate when D1 is empty.
         */
        if (
            chats.length === 0 &&
            !localStorage.getItem(
                "personalAI_cloud_migrated"
            )
        ) {
            const localChats =
                loadLocalChats();

            if (localChats.length) {
                await migrateLocalChats(
                    localChats
                );

                localStorage.setItem(
                    "personalAI_cloud_migrated",
                    "1"
                );

                return;
            }
        }

        if (chats.length === 0) {

            setCurrentChat(null);

            conversationHistory =
                [];


            renderMessages(null);

            return;
        }

        let target =
            chats.find(
                chat =>
                    String(chat.id) ===
                    String(currentChatId)
            );

        if (!target) {
            target =
                chats[0];

            setCurrentChat(
                target.id
            );
        }

        await openChat(
            target.id
        );

    } catch (error) {

        console.error(
            "Cloud chat load failed:",
            error
        );

        /*
         * Local fallback.
         */
        chats =
            loadLocalChats();

        renderChatList();

        if (chats.length) {

            let target =
                chats.find(
                    chat =>
                        String(chat.id) ===
                        String(currentChatId)
                );

            if (!target) {
                target =
                    chats[0];

                setCurrentChat(
                    target.id
                );
            }

            conversationHistory =
                (target.messages || []).map(
                    item => ({
                        role: item.role,
                        content: item.content
                    })
                );

            renderMessages(
                target
            );

        } else {

            renderMessages(
                null
            );
        }
    }
}


/* =========================================================
   MIGRATE V1 LOCAL CHATS
   ========================================================= */

async function migrateLocalChats(
    localChats
) {

    for (const localChat of localChats) {

        const title =
            localChat.title ||
            "New Chat";

        const created =
            await apiRequest(
                "/chats",
                {
                    method: "POST",
                    body: makeFormData({
                        title
                    })
                }
            );

        if (
            !created.chat
        ) {
            continue;
        }

        const remoteChat =
            {
                id: created.chat.id,
                title:
                    created.chat.title,
                pinned:
                    Number(
                        created.chat.pinned
                    ) || 0,
                folder_id:
                    created.chat.folder_id ?? null,
                messages: []
            };

        chats.unshift(
            remoteChat
        );

        const localMessages =
            Array.isArray(
                localChat.messages
            )
                ? localChat.messages
                : [];

        for (
            const item of localMessages
        ) {

            if (
                !item ||
                !item.role ||
                !item.content
            ) {
                continue;
            }

            try {

                await saveMessageToCloud(
                    remoteChat.id,
                    item.role,
                    item.content
                );

            } catch (error) {

                console.error(
                    "Migration message error:",
                    error
                );

            }
        }
    }

    chats.sort(
        (a, b) =>
            Number(b.pinned) -
            Number(a.pinned)
    );

    cacheChats();

    renderChatList();

    if (chats.length) {

        setCurrentChat(
            chats[0].id
        );

        await openChat(
            chats[0].id
        );
    }
}


/* =========================================================
   CREATE CHAT
   ========================================================= */

/* Phase 4.2: lazy creation. Opening a New Chat must NOT
   create a server chat or a Recents row — earlier it did
   (POST /chats at once), so every accidental New Chat
   left an empty "New Chat" in history. Now this only
   clears the view; the real chat is created by the send
   flow (CREATE CHAT IF NEEDED) when the first message
   is sent. */
function startNewChat() {

    setCurrentChat(null);

    conversationHistory = [];


    renderMessages(null);

    renderChatList();
}


async function createChat(
    title = "New Chat"
) {

    /* -----------------------------------------
       PRIVATE MODE
       ----------------------------------------- */

    if (privateModeEnabled) {

    const privateChat = {
        id:
            "private-" +
            Date.now(),

        title:
            title.trim() ||
            "Private Chat",

        pinned: 0,

        folder_id: null,

        messages: []
    };

    chats.unshift(
        privateChat
    );

    setCurrentChat(
        privateChat.id
    );

    conversationHistory = [];


    renderMessages(
        privateChat
    );

    return privateChat;
}


    /* -----------------------------------------
       NORMAL CLOUD CHAT
       ----------------------------------------- */

    try {

        const data =
            await apiRequest(
                "/chats",
                {
                    method: "POST",

                    body: makeFormData({
                        title:
                            title.trim() ||
                            "New Chat",

                        ...(currentFolderId !== null &&
                        currentFolderId !== "none" &&
                        Number.isFinite(
                            Number(
                                currentFolderId
                            )
                        )
                            ? {
                                folder_id:
                                    String(
                                        currentFolderId
                                    )
                            }
                            : {})
                    })
                }
            );

        const remote =
            data.chat;

        if (!remote) {

            throw new Error(
                "Chat create failed"
            );
        }

        const chat = {

            id:
                remote.id,

            title:
                remote.title ||
                "New Chat",

            pinned:
                Number(
                    remote.pinned
                ) || 0,

            folder_id:
                remote.folder_id ??
                null,

            messages: []
        };

        chats.unshift(
            chat
        );

        setCurrentChat(
            chat.id
        );

        conversationHistory =
            [];


        cacheChats();

        renderChatList();

        renderMessages(
            chat
        );

        return chat;

    } catch (error) {

        console.error(
            "Create chat error:",
            error
        );

        throw error;
    }
}


/* =========================================================
   OPEN CHAT
   ========================================================= */

async function openChat(
    chatId
) {

    const chat =
        chats.find(
            item =>
                String(item.id) ===
                String(chatId)
        );

    if (!chat) {
        return;
    }

    setCurrentChat(
        chat.id
    );

    try {

        if (
            String(chat.id).startsWith(
                "private-"
            )
        ) {
            chat.messages =
                Array.isArray(chat.messages)
                    ? chat.messages
                    : [];
        } else {

            const data =
                await apiRequest(
                    `/chats/${encodeURIComponent(chat.id)}/messages`
                );

            chat.messages =
                Array.isArray(data.messages)
                    ? data.messages.map(
                        item => ({
                            id: item.id,
                            chat_id:
                                item.chat_id,
                            role:
                                item.role,
                            content:
                                item.content,
                            created_at:
                                item.created_at
                        })
                    )
                    : [];

            /* Phase 6 — attach stored files to their messages
               so the download links render. Best effort: a
               failure here never blocks opening the chat. */
            try {

                const filesData =
                    await apiRequest(
                        `/chats/${encodeURIComponent(chat.id)}/files`
                    );

                const filesByMessage = {};

                (filesData.files || []).forEach(
                    file => {
                        filesByMessage[file.message_id] =
                            file;
                    }
                );

                chat.messages.forEach(
                    item => {
                        if (filesByMessage[item.id]) {
                            item.file =
                                filesByMessage[item.id];
                        }
                    }
                );

            } catch (filesError) {

                console.error(
                    "Load chat files error:",
                    filesError
                );
            }
        }

    } catch (error) {

        console.error(
            "Open chat error:",
            error
        );

        /*
         * Use local cache if available.
         */
    }

    conversationHistory =
        (chat.messages || []).map(
            item => ({
                role: item.role,
                content: item.content
            })
        );

    renderMessages(
        chat
    );

    cacheChats();

    renderChatList();

    if (
        window.innerWidth <= 700 &&
        sidebar
    ) {
        closeMobileSidebar();
    }
}


/* =========================================================
   STEP 9 — SIDEBAR ICONS + ACTION MENUS
   ========================================================= */

let sidebarActionMenu = null;

function sidebarIcon(name, className = "sidebar-menu-icon") {
    const paths = {
        pin: '<path d="M8 4l8 8"/><path d="M9 3l6 6"/><path d="M6 8l10 10"/><path d="M7 17l-3 3"/><path d="M10 14l-5 5"/>',
        folder: '<path d="M3.5 7.5h6l1.8 2h9.2v8.5a2 2 0 0 1-2 2h-15z"/><path d="M3.5 7.5v-.8a1.7 1.7 0 0 1 1.7-1.7h4.2l1.8 2"/>',
        rename: '<path d="M4 20h4l10.5-10.5a2.1 2.1 0 0 0-3-3L5 17z"/><path d="M13.5 7.5l3 3"/>',
        delete: '<path d="M4 7h16"/><path d="M9 7V4h6v3"/><path d="M7 7l1 13h8l1-13"/><path d="M10 11v5M14 11v5"/>',
        more: '<circle cx="5" cy="12" r="1.2" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.2" fill="currentColor" stroke="none"/><circle cx="19" cy="12" r="1.2" fill="currentColor" stroke="none"/>',
        chat: '<path d="M5 5.5h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H11l-4.5 3v-3H5a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2z"/>',
        star: '<path d="m12 4 2.2 4.5 5 .7-3.6 3.5.9 5-4.5-2.4-4.5 2.4.9-5-3.6-3.5 5-.7z"/>',
        unpin: '<path d="M7 5l10 10"/><path d="M16 3l5 5-3 1-4 4-4 4-3 1 1-3 4-4 4-4z"/><path d="M4 20l3-3"/>',
        check: '<path d="m5 12 4 4L19 6"/>',
        back: '<path d="M15 6l-6 6 6 6"/>',
        sparkle: '<path d="M12 3l1.9 5.6 5.6 1.9-5.6 1.9L12 17.5l-1.9-5.6L4.5 10l5.6-1.9z"/>',
        user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-3.5 4.5-5 8-5s6.5 1.5 8 5"/>',
        settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1-1.8 1.8-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.6V20h-2.6v-.2a1.7 1.7 0 0 0-1-1.6 1.7 1.7 0 0 0-1.9.3l-.1.1-1.8-1.8.1-.1A1.7 1.7 0 0 0 8 15a1.7 1.7 0 0 0-1.6-1H6v-2.6h.4A1.7 1.7 0 0 0 8 10a1.7 1.7 0 0 0-.3-1.9l-.1-.1 1.8-1.8.1.1a1.7 1.7 0 0 0 1.9.3 1.7 1.7 0 0 0 1-1.6V4h2.6v.2a1.7 1.7 0 0 0 1 1.6 1.7 1.7 0 0 0 1.9-.3l.1-.1 1.8 1.8-.1.1a1.7 1.7 0 0 0-.3 1.9 1.7 1.7 0 0 0 1.6 1H22v2.6h-.4a1.7 1.7 0 0 0-1.6 1Z"/>',
        help: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.4 2.3c-.8.3-.9 1-.9 1.7"/><path d="M12 17h.01"/>',
        download: '<path d="M12 3v12"/><path d="M8 11l4 4 4-4"/><path d="M5 20h14"/>',
        logout: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="m16 17 5-5-5-5M21 12H9"/>',
    };
    // SVG elements must be created in the SVG namespace. Creating an
    // "svg" tag with document.createElement() gives it the HTML namespace,
    // so its path/circle children may not render in the collapsed sidebar.
    const svg = document.createElementNS(
        "http://www.w3.org/2000/svg",
        "svg"
    );
    svg.classList.add(...String(className).split(/\s+/).filter(Boolean));
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('aria-hidden', 'true');
    svg.innerHTML = paths[name] || paths.more;
    return svg;
}

function closeSidebarActionMenu() {
    if (sidebarActionMenu) {
        sidebarActionMenu.remove();
        sidebarActionMenu = null;
    }
}

function placeSidebarActionMenu(menu, anchor) {
    const rect = anchor.getBoundingClientRect();
    const menuWidth = 188;
    const gap = 7;
    let left = rect.right - menuWidth;
    if (left < 8) left = 8;
    let top = rect.bottom + gap;
    const height = Math.min(menu.offsetHeight || 220, 260);
    if (top + height > window.innerHeight - 8) {
        top = Math.max(8, rect.top - height - gap);
    }
    menu.style.left = `${left}px`;
    menu.style.top = `${top}px`;
}

function makeSidebarMenuItem(icon, label, onClick, danger = false) {
    const item = document.createElement('button');
    item.type = 'button';
    item.className = `sidebar-action-menu-item${danger ? ' danger' : ''}`;
    item.appendChild(sidebarIcon(icon));
    const text = document.createElement('span');
    text.textContent = label;
    item.appendChild(text);
    item.addEventListener('click', async event => {
        event.stopPropagation();
        closeSidebarActionMenu();
        await onClick();
    });
    return item;
}

function openChatActionMenu(chat, anchor) {
    closeSidebarActionMenu();

    const menu = document.createElement('div');
    menu.className = 'sidebar-action-menu';
    menu.setAttribute('role', 'menu');

    menu.appendChild(makeSidebarMenuItem(
        Number(chat.pinned) ? 'unpin' : 'pin',
        Number(chat.pinned) ? 'Unpin' : 'Pin',
        () => togglePin(chat)
    ));

    menu.appendChild(makeSidebarMenuItem(
        'folder',
        'Move to Project',
        () => openFolderPicker(chat, anchor)
    ));

    menu.appendChild(makeSidebarMenuItem(
        'rename',
        'Rename',
        () => renameChat(chat)
    ));

    menu.appendChild(makeSidebarMenuItem(
        'delete',
        'Delete',
        () => deleteChat(chat),
        true
    ));

    document.body.appendChild(menu);
    sidebarActionMenu = menu;
    placeSidebarActionMenu(menu, anchor);
}

document.addEventListener('click', event => {
    if (sidebarActionMenu && !sidebarActionMenu.contains(event.target) && !event.target.closest('.chat-more-btn')) {
        closeSidebarActionMenu();
    }
});

document.addEventListener('keydown', event => {
    if (event.key === 'Escape') closeSidebarActionMenu();
});

/* =========================================================
   RENDER CHAT LIST
   ========================================================= */

function renderChatList(
    sourceChats = chats
) {

    if (!chatList || !pinnedList) {
        return;
    }

    closeSidebarActionMenu();
    pinnedList.innerHTML = "";
    chatList.innerHTML = "";

    let list =
        Array.isArray(sourceChats)
            ? sourceChats.filter(
                chat =>
                    /* Private chats and not-yet-created
                       (pending) chats never show in the
                       list — a pending chat only becomes
                       real when the first message is sent
                       (Phase 4.2 lazy creation). */
                    !String(chat.id).startsWith(
                        "private-"
                    ) &&
                    !String(chat.id).startsWith(
                        "pending-"
                    ) &&
                    /* Hide empty chats: the server count
                       says 0 AND no messages are loaded
                       locally. A null count (old server)
                       never hides. */
                    !(
                        chat.message_count === 0 &&
                        (chat.messages || []).length === 0
                    )
            )
            : [];

    if (currentFolderId === null) {
        list = list.filter(
            chat =>
                chat.folder_id === null ||
                chat.folder_id === undefined
        );
    } else if (currentFolderId === "none") {
        list = list.filter(
            chat =>
                chat.folder_id === null ||
                chat.folder_id === undefined
        );
    } else {
        list = list.filter(
            chat =>
                String(chat.folder_id) ===
                String(currentFolderId)
        );
    }

    const isAllChats = currentFolderId === null;

    if (recentsLabel) {
        recentsLabel.textContent =
            isAllChats ? "Recents" : "Project Chats";
    }

    const pinned =
        isAllChats
            ? list.filter(chat => Number(chat.pinned) === 1)
            : [];

    const recents =
        isAllChats
            ? list.filter(chat => Number(chat.pinned) !== 1)
            : list;

    if (pinnedSection) {
        pinnedSection.hidden = pinned.length === 0;
    }

    function appendChatRow(target, chat) {
        const row = document.createElement("div");
        row.className = "v21-chat-row";

        const button = document.createElement("button");
        button.type = "button";
        button.className =
            "history-item" +
            (
                String(chat.id) === String(currentChatId)
                    ? " active"
                    : ""
            );
        button.title = chat.title || "New Chat";

        const titleWrap = document.createElement("span");
        titleWrap.className = "history-title-wrap";
        titleWrap.appendChild(
            sidebarIcon("chat", "history-chat-icon")
        );

        const titleText = document.createElement("span");
        titleText.className = "history-title-text";
        titleText.textContent = chat.title || "New Chat";
        titleWrap.appendChild(titleText);
        button.appendChild(titleWrap);

        button.addEventListener(
            "click",
            () => openChat(chat.id)
        );

        const moreBtn = document.createElement("button");
        moreBtn.type = "button";
        moreBtn.className = "chat-more-btn";
        moreBtn.title = "Chat actions";
        moreBtn.setAttribute(
            "aria-label",
            `Actions for ${chat.title || "New Chat"}`
        );
        moreBtn.appendChild(
            sidebarIcon("more", "chat-more-icon")
        );

        moreBtn.addEventListener(
            "click",
            event => {
                event.stopPropagation();
                if (
                    sidebarActionMenu &&
                    sidebarActionMenu.contains(event.target)
                ) {
                    return;
                }
                openChatActionMenu(chat, moreBtn);
            }
        );

        row.appendChild(button);
        row.appendChild(moreBtn);
        target.appendChild(row);
    }

    pinned.forEach(chat => {
        appendChatRow(pinnedList, chat);
    });

    if (!recents.length) {
        const empty = document.createElement("div");
        empty.className = "v21-empty-history";
        empty.textContent =
            isAllChats
                ? "No recent chats"
                : "No chats in this project";
        chatList.appendChild(empty);
    } else {
        recents.forEach(chat => {
            appendChatRow(chatList, chat);
        });
    }
}

/* =========================================================
   CHAT FOLDERS
   ========================================================= */

function closeFolderPicker() {
    if (folderPicker) {
        folderPicker.remove();
        folderPicker = null;
    }
}

function openFolderPicker(chat, anchor) {
    closeFolderPicker();

    if (!folders.length) {
        alert("আগে একটি folder তৈরি করো।");
        return;
    }

    folderPicker =
        document.createElement("div");

    folderPicker.className =
        "personal-ai-folder-picker";

    const title =
        document.createElement("div");

    title.className =
        "personal-ai-folder-picker-title";

    title.textContent =
        "Move to Folder";

    folderPicker.appendChild(title);

    const currentFolder =
        chat.folder_id === null ||
        chat.folder_id === undefined
            ? null
            : String(chat.folder_id);

    folders.forEach(folder => {
        const item =
            document.createElement("button");

        item.type = "button";
        item.className =
            "personal-ai-folder-picker-item";
        item.appendChild(sidebarIcon('folder', 'folder-picker-icon'));
        const itemText = document.createElement('span');
        itemText.textContent = folder.name;
        item.appendChild(itemText);

        if (
            String(folder.id) ===
            currentFolder
        ) {
            item.classList.add("active");
        }

        item.addEventListener(
            "click",
            async () => {
                closeFolderPicker();
                await moveChatToFolder(
                    chat,
                    folder.id
                );
            }
        );

        folderPicker.appendChild(item);
    });

    /* Remove from current folder */
    if (currentFolder !== null) {
        const removeFolder =
            document.createElement("button");

        removeFolder.type = "button";
        removeFolder.className =
            "personal-ai-folder-picker-item";
        removeFolder.appendChild(sidebarIcon('back', 'folder-picker-icon'));
        const removeText = document.createElement('span');
        removeText.textContent = "Remove from Project";
        removeFolder.appendChild(removeText);

        removeFolder.addEventListener(
            "click",
            async () => {
                closeFolderPicker();
                await moveChatToFolder(
                    chat,
                    null
                );
            }
        );

        folderPicker.appendChild(removeFolder);
    }

    document.body.appendChild(folderPicker);

    const rect =
        anchor.getBoundingClientRect();

    const pickerWidth = 190;

    let left =
        rect.right + 8;

    if (
        left + pickerWidth >
        window.innerWidth - 10
    ) {
        left =
            rect.left - pickerWidth - 8;
    }

    let top =
        rect.top;

    const pickerHeight =
        Math.min(
            folderPicker.offsetHeight,
            320
        );

    if (
        top + pickerHeight >
        window.innerHeight - 10
    ) {
        top =
            window.innerHeight -
            pickerHeight - 10;
    }

    folderPicker.style.left =
        `${Math.max(10, left)}px`;

    folderPicker.style.top =
        `${Math.max(10, top)}px`;
}

async function moveChatToFolder(
    chat,
    folderId
) {

    try {
        const formData =
            new FormData();

        if (folderId !== null) {
            formData.append(
                "folder_id",
                String(folderId)
            );
        }

        const data =
            await apiRequest(
                `/chats/${encodeURIComponent(chat.id)}/folder`,
                {
                    method: "PATCH",
                    body: formData
                }
            );

        const updated =
            data.chat || {};

        chat.folder_id =
            updated.folder_id ?? folderId;

        cacheChats();
        renderFolders();
        renderChatList();

    } catch (error) {
        console.error(
            "Move chat to folder error:",
            error
        );

        alert(
            error.message ||
            "Chat folder-এ নেওয়া যায়নি।"
        );
    }
}

async function loadFolders() {

    if (!folderList) {
        return;
    }

    try {
        const data =
            await apiRequest("/folders");

        folders =
            Array.isArray(data.folders)
                ? data.folders
                : [];

        renderFolders();

    } catch (error) {
        console.error(
            "Failed to load folders:",
            error
        );
    }
}

function renderFolders() {

    if (!folderList) {
        return;
    }

    closeSidebarActionMenu();
    folderList.innerHTML = "";

    const allItem = document.createElement("button");
    allItem.type = "button";
    allItem.className =
        "folder-item" +
        (currentFolderId === null ? " active" : "");

    const allName = document.createElement('span');
    allName.className = 'folder-item-name';
    allName.appendChild(sidebarIcon('chat', 'folder-item-icon'));
    const allText = document.createElement('span');
    allText.textContent = 'All Chats';
    allName.appendChild(allText);
    allItem.appendChild(allName);

    allItem.addEventListener("click", () => {
        currentFolderId = null;
        closeFolderPicker();
        renderFolders();
        renderChatList();
    });
    folderList.appendChild(allItem);

    folders.forEach(folder => {
        const item = document.createElement("div");
        item.className =
            "folder-item" +
            (
                String(folder.id) === String(currentFolderId)
                    ? " active"
                    : ""
            );

        const name = document.createElement("button");
        name.type = "button";
        name.className = "folder-item-name";
        name.title = folder.name;
        name.appendChild(sidebarIcon('folder', 'folder-item-icon'));
        const text = document.createElement('span');
        text.textContent = folder.name;
        name.appendChild(text);
        name.addEventListener("click", () => {
            currentFolderId = folder.id;
            closeFolderPicker();
            renderFolders();
            renderChatList();
        });

        const moreBtn = document.createElement('button');
        moreBtn.type = 'button';
        moreBtn.className = 'folder-more-btn';
        moreBtn.title = 'Project actions';
        moreBtn.setAttribute('aria-label', `Actions for ${folder.name}`);
        moreBtn.appendChild(sidebarIcon('more', 'folder-more-icon'));
        moreBtn.addEventListener('click', event => {
            event.stopPropagation();
            closeSidebarActionMenu();
            const menu = document.createElement('div');
            menu.className = 'sidebar-action-menu project-action-menu';
            menu.setAttribute('role', 'menu');
            menu.appendChild(makeSidebarMenuItem('rename', 'Rename Project', () => renameFolder(folder)));
            menu.appendChild(makeSidebarMenuItem('delete', 'Delete Project', () => deleteFolder(folder), true));
            document.body.appendChild(menu);
            sidebarActionMenu = menu;
            placeSidebarActionMenu(menu, moreBtn);
        });

        item.appendChild(name);
        item.appendChild(moreBtn);
        folderList.appendChild(item);
    });
}

/* =========================================================
   PHASE 7 — IN-APP MODAL (replaces native prompt/confirm)
   Premium dark-glass dialog for chat/folder rename +
   delete. The browser's own "127.0.0.1:8000 says" prompt
   is gone — everything now renders inside the app.
   ========================================================= */

let msModalEl = null;
let msModalCleanup = null;

function closeMsModal() {

    if (msModalEl) {
        msModalEl.remove();
        msModalEl = null;
    }

    if (msModalCleanup) {
        msModalCleanup();
        msModalCleanup = null;
    }
}

function msModalShell(title) {

    closeMsModal();

    const overlay =
        document.createElement("div");

    overlay.className =
        "ms-modal-overlay";

    const card =
        document.createElement("div");

    card.className =
        "ms-modal";

    card.setAttribute(
        "role",
        "dialog"
    );

    card.setAttribute(
        "aria-modal",
        "true"
    );

    const head =
        document.createElement("div");

    head.className =
        "ms-modal-title";

    head.textContent =
        title;

    card.appendChild(head);

    overlay.appendChild(card);

    document.body.appendChild(overlay);

    msModalEl = overlay;

    return { overlay, card };
}

function msModalButton(label, className, onClick) {

    const btn =
        document.createElement("button");

    btn.type = "button";
    btn.className =
        "ms-modal-btn " + className;
    btn.textContent = label;

    btn.addEventListener(
        "click",
        onClick
    );

    return btn;
}

function msModalActions(card, buttons) {

    const row =
        document.createElement("div");

    row.className =
        "ms-modal-actions";

    buttons.forEach(btn => {
        row.appendChild(btn);
    });

    card.appendChild(row);

    return row;
}

function msModalEsc(onEscape) {

    const handler = event => {
        if (event.key === "Escape") {
            event.preventDefault();
            event.stopPropagation();
            onEscape();
        }
    };

    document.addEventListener(
        "keydown",
        handler,
        true
    );

    msModalCleanup = () =>
        document.removeEventListener(
            "keydown",
            handler,
            true
        );
}

function showRenameModal({
    title,
    label,
    value,
    confirmLabel = "Save"
}) {

    return new Promise(resolve => {

        const { overlay, card } =
            msModalShell(title);

        const lab =
            document.createElement("label");

        lab.className =
            "ms-modal-label";

        lab.textContent =
            label;

        card.appendChild(lab);

        const input =
            document.createElement("input");

        input.type = "text";
        input.className =
            "ms-modal-input";
        input.value =
            value || "";
        input.maxLength = 120;
        input.setAttribute(
            "aria-label",
            label
        );

        card.appendChild(input);

        let settled = false;

        const done = result => {
            if (settled) {
                return;
            }
            settled = true;
            closeMsModal();
            resolve(result);
        };

        const save = () => {
            const text =
                input.value.trim();
            if (!text) {
                input.classList.add(
                    "ms-modal-input-error"
                );
                input.focus();
                return;
            }
            done(text);
        };

        input.addEventListener(
            "keydown",
            event => {
                if (event.key === "Enter") {
                    event.preventDefault();
                    save();
                }
            }
        );

        input.addEventListener(
            "input",
            () => {
                input.classList.remove(
                    "ms-modal-input-error"
                );
            }
        );

        msModalActions(card, [
            msModalButton(
                "Cancel",
                "ms-modal-btn-ghost",
                () => done(null)
            ),
            msModalButton(
                confirmLabel,
                "ms-modal-btn-primary",
                save
            )
        ]);

        overlay.addEventListener(
            "click",
            event => {
                if (event.target === overlay) {
                    done(null);
                }
            }
        );

        msModalEsc(() => done(null));

        input.focus();
        input.select();
    });
}

function showDeleteModal({
    title,
    message,
    confirmLabel = "Delete"
}) {

    return new Promise(resolve => {

        const { overlay, card } =
            msModalShell(title);

        const msg =
            document.createElement("p");

        msg.className =
            "ms-modal-message";

        msg.textContent =
            message;

        card.appendChild(msg);

        let settled = false;

        const done = result => {
            if (settled) {
                return;
            }
            settled = true;
            closeMsModal();
            resolve(result);
        };

        const dangerBtn =
            msModalButton(
                confirmLabel,
                "ms-modal-btn-danger",
                () => done(true)
            );

        msModalActions(card, [
            msModalButton(
                "Cancel",
                "ms-modal-btn-ghost",
                () => done(false)
            ),
            dangerBtn
        ]);

        overlay.addEventListener(
            "click",
            event => {
                if (event.target === overlay) {
                    done(false);
                }
            }
        );

        msModalEsc(() => done(false));

        dangerBtn.focus();
    });
}


/* =========================================================
   PHASE 7 — PROFILE CARD + MENU
   ChatGPT-style: avatar + name at the sidebar bottom.
   Click opens a menu (Personalization, Profile, Settings,
   Help, Export Chat, Log out). No "Upgrade plan" — the
   app is free. Avatar is stored in localStorage.
   ========================================================= */

const PROFILE_NAME_KEY =
    "personalAI_profileName";

const PROFILE_AVATAR_KEY =
    "personalAI_profileAvatar";

const PROFILE_DEFAULT_NAME =
    "Mesbaul Islam";

let profileMenuEl = null;

function getProfileName() {

    const stored =
        (
            localStorage.getItem(
                PROFILE_NAME_KEY
            ) || ""
        ).trim();

    return stored || PROFILE_DEFAULT_NAME;
}

function profileFirstName() {

    const first =
        getProfileName().split(/\s+/)[0];

    return first || "Mesbaul";
}

function getProfileAvatar() {
    return localStorage.getItem(
        PROFILE_AVATAR_KEY
    ) || "";
}

function renderProfileCard() {

    const card =
        document.getElementById("profileCard");

    const avatar =
        document.getElementById("profileAvatar");

    const nameEl =
        document.getElementById("profileCardName");

    if (!card || !avatar || !nameEl) {
        return;
    }

    const name = getProfileName();

    nameEl.textContent = name;
    card.title = name;

    const photo = getProfileAvatar();

    if (photo) {
        avatar.textContent = "";
        avatar.style.backgroundImage =
            `url("${photo}")`;
        avatar.classList.add("has-photo");
    } else {
        avatar.style.backgroundImage = "";
        avatar.classList.remove("has-photo");
        avatar.textContent =
            (name.trim()[0] || "M").toUpperCase();
    }

    updateWelcomeGreeting();
}

function updateWelcomeGreeting() {

    const first = profileFirstName();

    document
        .querySelectorAll(".welcome h1")
        .forEach(heading => {
            heading.textContent =
                `How can I help you, ${first}?`;
        });
}

function closeProfileMenu() {

    if (profileMenuEl) {
        profileMenuEl.remove();
        profileMenuEl = null;
    }

    const card =
        document.getElementById("profileCard");

    if (card) {
        card.setAttribute(
            "aria-expanded",
            "false"
        );
    }

    document.removeEventListener(
        "click",
        profileMenuOutsideClick,
        true
    );

    document.removeEventListener(
        "keydown",
        profileMenuKeyHandler,
        true
    );
}

function profileMenuOutsideClick(event) {

    if (
        profileMenuEl &&
        !profileMenuEl.contains(event.target) &&
        !event.target.closest("#profileCard")
    ) {
        closeProfileMenu();
    }
}

function profileMenuKeyHandler(event) {

    if (event.key === "Escape") {
        event.preventDefault();
        event.stopPropagation();
        closeProfileMenu();
    }
}

function makeProfileMenuItem(icon, label, onClick, danger) {

    const item =
        document.createElement("button");

    item.type = "button";

    item.className =
        "profile-menu-item" +
        (danger ? " danger" : "");

    item.appendChild(
        sidebarIcon(icon, "profile-menu-icon")
    );

    const text =
        document.createElement("span");

    text.textContent = label;

    item.appendChild(text);

    item.addEventListener(
        "click",
        event => {
            event.stopPropagation();
            closeProfileMenu();
            onClick();
        }
    );

    return item;
}

function placeProfileMenu(menu, anchor) {

    const rect =
        anchor.getBoundingClientRect();

    const gap = 8;
    const width = 240;
    const height =
        menu.offsetHeight || 280;

    if (
        sidebarCollapsed &&
        window.innerWidth > 700
    ) {
        /* Collapsed rail: menu pops out to the right
           of the avatar, like ChatGPT's rail. */
        menu.style.left =
            `${rect.right + gap}px`;

        menu.style.top =
            `${Math.max(
                8,
                Math.min(
                    rect.top,
                    window.innerHeight - height - 8
                )
            )}px`;
    } else {
        /* Expanded sidebar: menu pops up above the
           profile card. */
        menu.style.left =
            `${Math.max(
                8,
                Math.min(
                    rect.left,
                    window.innerWidth - width - 8
                )
            )}px`;

        menu.style.top =
            `${Math.max(
                8,
                rect.top - height - gap
            )}px`;
    }
}

function openProfileMenu() {

    if (profileMenuEl) {
        closeProfileMenu();
        return;
    }

    const card =
        document.getElementById("profileCard");

    if (!card) {
        return;
    }

    closeSidebarActionMenu();

    const menu =
        document.createElement("div");

    menu.className =
        "profile-menu";

    menu.setAttribute(
        "role",
        "menu"
    );

    menu.appendChild(
        makeProfileMenuItem(
            "sparkle",
            "Personalization",
            () => openSettingsPanel("AI Personality")
        )
    );

    menu.appendChild(
        makeProfileMenuItem(
            "user",
            "Profile",
            () => openProfileEditor()
        )
    );

    menu.appendChild(
        makeProfileMenuItem(
            "settings",
            "Settings",
            () => openSettingsPanel()
        )
    );

    menu.appendChild(
        makeProfileMenuItem(
            "help",
            "Help",
            () => openSettingsPanel("About")
        )
    );

    menu.appendChild(
        makeProfileMenuItem(
            "download",
            "Export Chat",
            () => exportCurrentChat()
        )
    );

    const divider =
        document.createElement("div");

    divider.className =
        "profile-menu-divider";

    menu.appendChild(divider);

    menu.appendChild(
        makeProfileMenuItem(
            "logout",
            "Log out",
            () => doLogout(),
            true
        )
    );

    document.body.appendChild(menu);

    profileMenuEl = menu;

    card.setAttribute(
        "aria-expanded",
        "true"
    );

    placeProfileMenu(menu, card);

    document.addEventListener(
        "click",
        profileMenuOutsideClick,
        true
    );

    document.addEventListener(
        "keydown",
        profileMenuKeyHandler,
        true
    );
}

function openProfileEditor() {

    const { overlay, card } =
        msModalShell("Profile");

    const previewRow =
        document.createElement("div");

    previewRow.className =
        "ms-profile-preview-row";

    const preview =
        document.createElement("span");

    preview.className =
        "profile-avatar ms-profile-preview";

    const photo = getProfileAvatar();

    if (photo) {
        preview.style.backgroundImage =
            `url("${photo}")`;
        preview.classList.add("has-photo");
    } else {
        preview.textContent =
            (getProfileName().trim()[0] || "M")
                .toUpperCase();
    }

    previewRow.appendChild(preview);

    const changeBtn =
        document.createElement("button");

    changeBtn.type = "button";
    changeBtn.className =
        "ms-modal-btn ms-modal-btn-ghost";
    changeBtn.textContent =
        "Change picture";

    changeBtn.addEventListener(
        "click",
        () => {
            const input =
                document.getElementById(
                    "profileAvatarInput"
                );
            if (input) {
                input.click();
            }
        }
    );

    previewRow.appendChild(changeBtn);

    card.appendChild(previewRow);

    const lab =
        document.createElement("label");

    lab.className =
        "ms-modal-label";

    lab.textContent =
        "Name";

    card.appendChild(lab);

    const input =
        document.createElement("input");

    input.type = "text";
    input.className =
        "ms-modal-input";
    input.value =
        getProfileName();
    input.maxLength = 60;
    input.setAttribute(
        "aria-label",
        "Name"
    );

    card.appendChild(input);

    let settled = false;

    const done = saved => {
        if (settled) {
            return;
        }
        settled = true;
        closeMsModal();
        if (saved) {
            renderProfileCard();
        }
    };

    const save = () => {
        const name =
            input.value.trim();
        localStorage.setItem(
            PROFILE_NAME_KEY,
            name || PROFILE_DEFAULT_NAME
        );
        done(true);
    };

    input.addEventListener(
        "keydown",
        event => {
            if (event.key === "Enter") {
                event.preventDefault();
                save();
            }
        }
    );

    msModalActions(card, [
        msModalButton(
            "Cancel",
            "ms-modal-btn-ghost",
            () => done(false)
        ),
        msModalButton(
            "Save",
            "ms-modal-btn-primary",
            save
        )
    ]);

    overlay.addEventListener(
        "click",
        event => {
            if (event.target === overlay) {
                done(false);
            }
        }
    );

    msModalEsc(() => done(false));

    input.focus();
    input.select();
}

function handleAvatarFile(file) {

    if (
        !file ||
        !file.type.startsWith("image/")
    ) {
        return;
    }

    const reader = new FileReader();

    reader.onload = () => {

        const img = new Image();

        img.onload = () => {

            /* Downscale to max 128px so the stored
               data URL stays small (~200KB guard). */
            const MAX = 128;
            const scale = Math.min(
                1,
                MAX / Math.max(img.width, img.height)
            );

            const w = Math.max(
                1,
                Math.round(img.width * scale)
            );

            const h = Math.max(
                1,
                Math.round(img.height * scale)
            );

            const canvas =
                document.createElement("canvas");

            canvas.width = w;
            canvas.height = h;

            const ctx =
                canvas.getContext("2d");

            ctx.drawImage(img, 0, 0, w, h);

            let dataUrl =
                canvas.toDataURL("image/jpeg", 0.85);

            if (dataUrl.length > 200 * 1024) {
                dataUrl =
                    canvas.toDataURL("image/jpeg", 0.6);
            }

            if (dataUrl.length > 200 * 1024) {
                alert(
                    "ছবিটা অনেক বড় — ছোট ছবি দাও।"
                );
                return;
            }

            try {
                localStorage.setItem(
                    PROFILE_AVATAR_KEY,
                    dataUrl
                );
            } catch (error) {
                console.error(
                    "Avatar save failed:",
                    error
                );
                alert(
                    "ছবি save করা যায়নি — ছোট ছবি দাও।"
                );
                return;
            }

            renderProfileCard();

            /* Keep the open Profile editor preview
               in sync when the picture changes. */
            document
                .querySelectorAll(
                    ".ms-profile-preview"
                )
                .forEach(el => {
                    el.style.backgroundImage =
                        `url("${dataUrl}")`;
                    el.classList.add("has-photo");
                    el.textContent = "";
                });
        };

        img.onerror = () => {
            alert("ছবিটা পড়া যায়নি।");
        };

        img.src = reader.result;
    };

    reader.readAsDataURL(file);
}

/* Phase 7: wire the profile card + avatar picker + the
   collapsed-rail search button. */
(function initPhase7Profile() {

    const card =
        document.getElementById("profileCard");

    if (card) {
        card.addEventListener(
            "click",
            event => {
                event.stopPropagation();
                openProfileMenu();
            }
        );
    }

    const avatarInput =
        document.getElementById(
            "profileAvatarInput"
        );

    if (avatarInput) {
        avatarInput.addEventListener(
            "change",
            () => {
                handleAvatarFile(
                    avatarInput.files &&
                    avatarInput.files[0]
                );
                avatarInput.value = "";
            }
        );
    }

    const railSearchBtn =
        document.getElementById("railSearchBtn");

    if (railSearchBtn) {
        railSearchBtn.addEventListener(
            "click",
            () => {
                const paletteBtn =
                    document.getElementById(
                        "paletteBtn"
                    );
                if (paletteBtn) {
                    paletteBtn.click();
                }
            }
        );
    }

    renderProfileCard();
})();

async function createFolder() {

    const name =
        window.prompt("Folder name:");

    if (!name || !name.trim()) {
        return;
    }

    try {
        await apiRequest(
            "/folders",
            {
                method: "POST",
                body: makeFormData({
                    name: name.trim()
                })
            }
        );

        await loadFolders();

    } catch (error) {
        console.error(
            "Create folder error:",
            error
        );

        alert(
            error.message ||
            "Folder তৈরি করা যায়নি।"
        );
    }
}

async function renameFolder(folder) {

    const name =
        await showRenameModal({
            title: "Rename project",
            label: "Folder name",
            value: folder.name || "",
            confirmLabel: "Save"
        });

    if (name === null) {
        return;
    }

    if (!name.trim()) {
        return;
    }

    try {
        const data =
            await apiRequest(
                `/folders/${encodeURIComponent(folder.id)}/rename`,
                {
                    method: "PATCH",
                    body: makeFormData({
                        name: name.trim()
                    })
                }
            );

        const updated =
            data.folder || {};

        folder.name =
            updated.name ||
            name.trim();

        renderFolders();

    } catch (error) {
        console.error(
            "Rename folder error:",
            error
        );

        alert(
            error.message ||
            "Folder rename করা যায়নি।"
        );
    }
}

async function deleteFolder(folder) {

    const confirmed =
        await showDeleteModal({
            title: "Delete project?",
            message:
                `"${folder.name}" folder delete করতে চাও?\n\nFolder-এর chat delete হবে না।`,
            confirmLabel: "Delete"
        });

    if (!confirmed) {
        return;
    }

    try {
        await apiRequest(
            `/folders/${encodeURIComponent(folder.id)}`,
            {
                method: "DELETE"
            }
        );

        chats.forEach(chat => {
            if (
                String(chat.folder_id) ===
                String(folder.id)
            ) {
                chat.folder_id = null;
            }
        });

        if (
            String(currentFolderId) ===
            String(folder.id)
        ) {
            currentFolderId = null;
        }

        folders =
            folders.filter(
                item =>
                    String(item.id) !==
                    String(folder.id)
            );

        cacheChats();
        renderFolders();
        renderChatList();

    } catch (error) {
        console.error(
            "Delete folder error:",
            error
        );

        alert(
            error.message ||
            "Folder delete করা যায়নি।"
        );
    }
}

if (newFolderBtn) {
    newFolderBtn.addEventListener(
        "click",
        createFolder
    );
}

document.addEventListener(
    "click",
    event => {
        if (
            folderPicker &&
            !folderPicker.contains(event.target) &&
            !event.target.closest("[title='Move to Folder']")
        ) {
            closeFolderPicker();
        }
    }
);

document.addEventListener(
    "keydown",
    event => {
        if (event.key === "Escape") {
            closeFolderPicker();
        }
    }
);


/* =========================================================
   SEARCH CHATS
   ========================================================= */

async function searchChats(
    query
) {

    const q =
        query.trim();

    if (!q) {

        renderChatList();

        return;
    }

    try {

        const data =
            await apiRequest(
                `/search-chats?q=${encodeURIComponent(q)}`
            );

        const results =
            Array.isArray(data.chats)
                ? data.chats.map(
                    chat => ({
                        ...chat,
                        messages: []
                    })
                )
                : [];

        renderChatList(
            results
        );

    } catch (error) {

        console.error(
            "Search error:",
            error
        );
    }
}


/* =========================================================
   RENAME CHAT
   ========================================================= */

async function renameChat(
    chat
) {

    const currentTitle =
        chat.title ||
        "New Chat";

    const newTitle =
        await showRenameModal({
            title: "Rename chat",
            label: "Chat name",
            value: currentTitle,
            confirmLabel: "Save"
        });

    if (
        newTitle === null
    ) {
        return;
    }

    const title =
        newTitle.trim();

    if (!title) {
        return;
    }

    try {

        const data =
            await apiRequest(
                `/chats/${encodeURIComponent(chat.id)}/rename`,
                {
                    method: "PATCH",
                    body: makeFormData({
                        title
                    })
                }
            );

        const updated =
            data.chat;

        chat.title =
            updated.title;

        chat.pinned =
            Number(
                updated.pinned
            ) || 0;

        cacheChats();

        renderChatList();

    } catch (error) {

        console.error(
            "Rename error:",
            error
        );

        alert(
            "Chat rename করা যায়নি।"
        );
    }
}


/* =========================================================
   PIN / UNPIN
   ========================================================= */

async function togglePin(
    chat
) {

    const nextValue =
        Number(chat.pinned)
            ? 0
            : 1;

    try {

        const data =
            await apiRequest(
                `/chats/${encodeURIComponent(chat.id)}/pin`,
                {
                    method: "PATCH",
                    body: makeFormData({
                        pinned:
                            String(nextValue)
                    })
                }
            );

        const updated =
            data.chat;

        chat.pinned =
            Number(
                updated.pinned
            ) || 0;

        chats.sort(
            (a, b) =>
                Number(b.pinned) -
                Number(a.pinned)
        );

        cacheChats();

        renderChatList();

    } catch (error) {

        console.error(
            "Pin error:",
            error
        );

        alert(
            "Pin change করা যায়নি।"
        );
    }
}


/* =========================================================
   DELETE CHAT
   ========================================================= */

async function deleteChat(
    chat
) {

    const confirmed =
        await showDeleteModal({
            title: "Move to Trash?",
            message:
                `"${chat.title || "New Chat"}" Trash-এ পাঠাতে চাও?`,
            confirmLabel: "Move to Trash"
        });

    if (!confirmed) {
        return;
    }

    try {

        await apiRequest(
            `/chats/${encodeURIComponent(chat.id)}`,
            {
                method: "DELETE"
            }
        );

        /* Phase 3: the chat is now in Trash. */
        loadTrash();

        chats =
            chats.filter(
                item =>
                    String(item.id) !==
                    String(chat.id)
            );

        if (
            String(currentChatId) ===
            String(chat.id)
        ) {

            if (chats.length) {

                setCurrentChat(
                    chats[0].id
                );

                await openChat(
                    chats[0].id
                );

            } else {

                setCurrentChat(
                    null
                );

                conversationHistory =
                    [];

                renderMessages(
                    null
                );
            }
        }

        cacheChats();

        renderChatList();

    } catch (error) {

        console.error(
            "Delete error:",
            error
        );

        alert(
            "Chat delete করা যায়নি।"
        );
    }
}


/* =========================================================
   PHASE 3 — TRASH
   ========================================================= */

async function loadTrash() {

    if (!trashList) {
        return;
    }

    try {

        const data =
            await apiRequest(
                "/trash"
            );

        trashedChats =
            Array.isArray(data.chats)
                ? data.chats.map(chat => ({
                    id: chat.id,
                    title:
                        chat.title ||
                        "New Chat",
                    pinned:
                        Number(chat.pinned) || 0,
                    folder_id:
                        chat.folder_id ?? null,
                    deleted_at:
                        chat.deleted_at || null,
                    messages: []
                }))
                : [];

        renderTrash();

    } catch (error) {

        console.error(
            "Trash load failed:",
            error
        );
    }
}

function renderTrash() {

    if (!trashList || !trashSection) {
        return;
    }

    trashList.innerHTML = "";

    trashSection.hidden =
        trashedChats.length === 0;

    trashedChats.forEach(chat => {

        const row =
            document.createElement("div");
        row.className = "v21-chat-row";

        const button =
            document.createElement("button");
        button.type = "button";
        button.className = "history-item";
        button.title =
            chat.title || "New Chat";

        const titleWrap =
            document.createElement("span");
        titleWrap.className =
            "history-title-wrap";
        titleWrap.appendChild(
            sidebarIcon(
                "delete",
                "history-chat-icon"
            )
        );

        const titleText =
            document.createElement("span");
        titleText.className =
            "history-title-text";
        titleText.textContent =
            chat.title || "New Chat";
        titleWrap.appendChild(titleText);
        button.appendChild(titleWrap);

        button.addEventListener(
            "click",
            event => {
                event.stopPropagation();
                openTrashActionMenu(chat, button);
            }
        );

        row.appendChild(button);
        trashList.appendChild(row);
    });
}

function openTrashActionMenu(chat, anchor) {

    closeSidebarActionMenu();

    const menu =
        document.createElement("div");
    menu.className = "sidebar-action-menu";
    menu.setAttribute("role", "menu");

    menu.appendChild(makeSidebarMenuItem(
        "check",
        "Restore",
        () => restoreChat(chat)
    ));

    menu.appendChild(makeSidebarMenuItem(
        "delete",
        "Delete forever",
        () => deleteChatForever(chat),
        true
    ));

    document.body.appendChild(menu);
    sidebarActionMenu = menu;
    placeSidebarActionMenu(menu, anchor);
}

async function restoreChat(chat) {

    try {

        const data =
            await apiRequest(
                `/chats/${encodeURIComponent(chat.id)}/restore`,
                {
                    method: "POST"
                }
            );

        const restored =
            data.chat;

        trashedChats =
            trashedChats.filter(
                item =>
                    String(item.id) !==
                    String(chat.id)
            );

        renderTrash();

        chats.unshift({
            id: restored.id,
            title:
                restored.title ||
                "New Chat",
            pinned:
                Number(restored.pinned) || 0,
            folder_id:
                restored.folder_id ?? null,
            messages: []
        });

        cacheChats();

        renderChatList();

    } catch (error) {

        console.error(
            "Restore error:",
            error
        );

        alert(
            "Chat restore করা যায়নি।"
        );
    }
}

async function deleteChatForever(chat) {

    const confirmed =
        await showDeleteModal({
            title: "Delete forever?",
            message:
                `"${chat.title || "New Chat"}" চিরতরে delete করতে চাও?`,
            confirmLabel: "Delete forever"
        });

    if (!confirmed) {
        return;
    }

    try {

        await apiRequest(
            `/chats/${encodeURIComponent(chat.id)}/permanent`,
            {
                method: "DELETE"
            }
        );

        trashedChats =
            trashedChats.filter(
                item =>
                    String(item.id) !==
                    String(chat.id)
            );

        renderTrash();

    } catch (error) {

        console.error(
            "Delete forever error:",
            error
        );

        alert(
            "Chat delete করা যায়নি।"
        );
    }
}


/* =========================================================
   RENDER MESSAGES
   ========================================================= */

function renderMessages(
    chat
) {

    if (!messages) {
        return;
    }

    messages.innerHTML =
        "";

    if (
        !chat ||
        !Array.isArray(chat.messages) ||
        chat.messages.length === 0
    ) {

        messages.innerHTML = `
            <div class="welcome" id="welcome">
                <div class="welcome-icon">
                    ✦
                </div>

                <h1>
                    How can I help you, ${escapeHtml(profileFirstName())}?
                </h1>

                <p>
                    Ask anything, get help, or start creating.
                </p>

                <div class="welcome-suggestions">
                    <button type="button" class="welcome-suggestion" data-prompt="Explain something to me simply">
                        <span class="welcome-suggestion-icon">✦</span>
                        <span>Explain something</span>
                    </button>

                    <button type="button" class="welcome-suggestion" data-prompt="Help me write something">
                        <span class="welcome-suggestion-icon">✎</span>
                        <span>Write something</span>
                    </button>

                    <button type="button" class="welcome-suggestion" data-prompt="Help me with some code">
                        <span class="welcome-suggestion-icon">&lt;/&gt;</span>
                        <span>Help with code</span>
                    </button>

                    <button type="button" class="welcome-suggestion" data-prompt="Give me some creative ideas">
                        <span class="welcome-suggestion-icon">✧</span>
                        <span>Brainstorm ideas</span>
                    </button>
                </div>
            </div>
        `;

        return;
    }

    chat.messages.forEach(
        item => {

            addMessage(
    item.role === "user"
        ? "user"
        : "ai",
    item.content,
    item.imageUrl || null,
    false,
    item.created_at || null,
    item.file || null
);
        }
    );

    scrollToBottom();
}


/* =========================================================
   IMAGE UPLOAD
   ========================================================= */

if (uploadBtn) {

    uploadBtn.addEventListener(
        "click",
        () => {

            imageInput.click();

        }
    );
}


if (imageInput) {

    imageInput.addEventListener(
        "change",
        () => {

            const file =
                imageInput.files[0];

            if (!file) {
                return;
            }

            if (
                !file.type.startsWith(
                    "image/"
                )
            ) {

                alert(
                    "Please select an image."
                );

                imageInput.value =
                    "";

                return;
            }

            selectedImage =
                file;

            const reader =
                new FileReader();

            reader.onload =
                event => {

                    previewImage.src =
                        event.target.result;

                    imagePreview.classList.add(
                        "active"
                    );
                };

            reader.readAsDataURL(
                file
            );
        }
    );
}


/* =========================================================
   REMOVE IMAGE
   ========================================================= */

if (removeImage) {

    removeImage.addEventListener(
        "click",
        () => {

            selectedImage =
                null;

            imageInput.value =
                "";

            previewImage.src =
                "";

            imagePreview.classList.remove(
                "active"
            );
        }
    );
}

/* =========================================================
   REGENERATE MESSAGE
   ========================================================= */

async function regenerateMessage(messageElement) {

    const chat = getCurrentChat();

    if (
        !chat ||
        !Array.isArray(chat.messages)
    ) {
        return;
    }

    const renderedMessages =
        Array.from(
            messages.querySelectorAll(".message")
        );

    const messageIndex =
        renderedMessages.indexOf(
            messageElement
        );

    if (messageIndex < 0) {
        return;
    }

    const aiMessage =
        chat.messages[messageIndex];

    if (
        !aiMessage ||
        aiMessage.role !== "assistant"
    ) {
        return;
    }

    if (
        !privateModeEnabled &&
        !aiMessage.id
    ) {
        return;
    }

    /* Only regenerate the latest AI response */
    if (
        messageIndex !==
        chat.messages.length - 1
    ) {
        alert(
            "শুধু সর্বশেষ AI response regenerate করা যাবে।"
        );
        return;
    }

    const userMessage =
        chat.messages[messageIndex - 1];

    if (
        !userMessage ||
        userMessage.role !== "user"
    ) {
        return;
    }

    const textElement =
        messageElement.querySelector(
            ".message-text"
        );

    const copyBtn =
        messageElement.querySelector(
            ".copy-message-btn"
        );

    const regenerateBtn =
        messageElement.querySelector(
            ".regenerate-message-btn"
        );

    if (regenerateBtn) {
        regenerateBtn.disabled = true;
regenerateBtn.innerHTML = `
    <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M20 11a8 8 0 0 0-14.9-3"></path>
        <path d="M5 4v4h4"></path>
        <path d="M4 13a8 8 0 0 0 14.9 3"></path>
        <path d="M19 20v-4h-4"></path>
    </svg>
    <span>Regenerating...</span>
`;
    }

    if (copyBtn) {
        copyBtn.disabled = true;
    }

    if (textElement) {
        textElement.classList.add(
            "typing"
        );

        textElement.innerHTML = `
            <span class="thinking-dots">
                <span></span>
                <span></span>
                <span></span>
            </span>
        `;
    }

    try {

        /* -----------------------------------------
           ASK AI AGAIN
           ----------------------------------------- */

        const previousHistory =
            chat.messages
                .slice(
                    0,
                    messageIndex - 1
                )
                .map(item => ({
                    role: item.role,
                    content: item.content
                }));

        const formData =
            new FormData();

        formData.append(
            "message",
            userMessage.content
        );

        formData.append(
            "history",
            JSON.stringify(
                previousHistory
            )
        );

        formData.append(
            "use_web_search",
            String(webSearchEnabled)
        );

        formData.append(
            "model",
            currentModel
        );

        /* Phase 5: custom provider — see text chat. */
        appendCustomProviderFields(formData);

        formData.append(
            "creativity",
            String(currentCreativity)
        );

        formData.append(
            "length",
            currentAnswerLength
        );

        /* Phase 3: persona + custom instructions. */
        appendAiPersonalization(formData);

        let aiReply = "";

        try {

            aiReply = await streamChat(
                formData,
                {
                    onDelta: full => {
                        if (textElement) {
                            textElement.classList.remove(
                                "typing"
                            );

                            textElement.classList.add(
                                "streaming"
                            );

                            textElement.innerHTML =
                                renderMarkdown(full) +
                                '<span class="stream-cursor"></span>';
                        }
                    },
                }
            );

        } catch (streamError) {

            if (
                streamError &&
                streamError.partial
            ) {
                aiReply = streamError.partial;
            } else {
                throw streamError;
            }
        }

        if (!aiReply) {
            aiReply = "No response received.";
        }

        /* -----------------------------------------
           DELETE OLD AI MESSAGE FROM D1
           ----------------------------------------- */

        if (
            !privateModeEnabled &&
            aiMessage &&
            aiMessage.id
        ) {
            await apiRequest(
                `/chats/${encodeURIComponent(chat.id)}/messages/${encodeURIComponent(aiMessage.id)}`,
                {
                    method: "DELETE"
                }
            );
        }

        /* -----------------------------------------
           SAVE NEW AI MESSAGE
           ----------------------------------------- */

        let savedAssistant = null;

        if (!privateModeEnabled) {

            savedAssistant =
                await saveMessageToCloud(
                    chat.id,
                    "assistant",
                    aiReply
                );
        }

        const newMessage =
            savedAssistant &&
            savedAssistant.message
                ? savedAssistant.message
                : null;

        /* -----------------------------------------
           UPDATE LOCAL CHAT
           ----------------------------------------- */

        chat.messages[
            messageIndex
        ] = {
            id:
                newMessage &&
                newMessage.id
                    ? newMessage.id
                    : null,

            chat_id:
                chat.id,

            role:
                "assistant",

            content:
                aiReply
        };

        conversationHistory =
            chat.messages.map(
                item => ({
                    role: item.role,
                    content: item.content
                })
            );

        if (textElement) {
            textElement.classList.remove(
                "typing"
            );

            textElement.classList.remove(
                "streaming"
            );

            textElement.innerHTML =
                renderMarkdown(aiReply);
        }

if (regenerateBtn) {
    regenerateBtn.disabled =
        false;

    regenerateBtn.innerHTML = `
        <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M20 11a8 8 0 0 0-14.9-3"></path>
            <path d="M5 4v4h4"></path>
            <path d="M4 13a8 8 0 0 0 14.9 3"></path>
            <path d="M19 20v-4h-4"></path>
        </svg>
        <span>Regenerate</span>
    `;
}

        if (copyBtn) {
            copyBtn.disabled =
                false;
        }

        cacheChats();
        renderChatList();
        scrollToBottom();

    } catch (error) {

        console.error(
            "Regenerate error:",
            error
        );

        if (textElement) {
            textElement.classList.remove(
                "typing"
            );

            textElement.classList.remove(
                "streaming"
            );

            textElement.innerHTML =
                renderMarkdown(
                    error.message ||
                    "Regenerate failed."
                );
        }

if (regenerateBtn) {
    regenerateBtn.disabled =
        false;

    regenerateBtn.innerHTML = `
        <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M20 11a8 8 0 0 0-14.9-3"></path>
            <path d="M5 4v4h4"></path>
            <path d="M4 13a8 8 0 0 0 14.9 3"></path>
            <path d="M19 20v-4h-4"></path>
        </svg>
        <span>Regenerate</span>
    `;
}

        if (copyBtn) {
            copyBtn.disabled =
                false;
        }
    }
}
/* =========================================================
   PHASE 1 — MARKDOWN + MODELS + STREAMING
   ========================================================= */

function escapeHtml(value) {
    return String(value)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
}

function inlineMd(text) {
    return text
        .replace(
            /`([^`\n]+)`/g,
            '<code class="md-inline-code">$1</code>'
        )
        .replace(
            /\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g,
            '<a class="md-link" href="$2" target="_blank" rel="noopener noreferrer">$1</a>'
        )
        .replace(
            /\*\*([^*]+)\*\*/g,
            "<strong>$1</strong>"
        )
        .replace(
            /(^|[^*\w])\*([^*\n]+)\*/g,
            "$1<em>$2</em>"
        );
}

function renderMarkdown(raw) {
    try {
        let text = String(raw || "");

        /* 1. Pull fenced code blocks out first, so nothing
           inside them is treated as markdown. */
        const codeBlocks = [];

        text = text.replace(
            /```(\w*)\n([\s\S]*?)(?:```|$)/g,
            (match, lang, code) => {
                const index = codeBlocks.length;
                codeBlocks.push({
                    lang: (lang || "").trim(),
                    code: code.replace(/\n$/, ""),
                });
                return "@@MSCODE" + index + "@@";
            }
        );

        /* 2. Escape everything else. */
        text = escapeHtml(text);

        /* 3. Block structure, line by line. */
        const lines = text.split("\n");
        let html = "";
        let inList = null;
        let inParagraph = false;
        let tableRows = [];

        const closeList = () => {
            if (inList) {
                html += inList === "ul" ? "</ul>" : "</ol>";
                inList = null;
            }
        };

        const closeParagraph = () => {
            if (inParagraph) {
                html += "</p>";
                inParagraph = false;
            }
        };

        const flushTable = () => {
            if (!tableRows.length) {
                return;
            }

            const header = tableRows[0];
            const body = tableRows.slice(1);

            html += '<div class="md-table-wrap"><table class="md-table"><thead><tr>';

            header.forEach(cell => {
                html += "<th>" + inlineMd(cell) + "</th>";
            });

            html += "</tr></thead><tbody>";

            body.forEach(row => {
                html += "<tr>";
                row.forEach(cell => {
                    html += "<td>" + inlineMd(cell) + "</td>";
                });
                html += "</tr>";
            });

            html += "</tbody></table></div>";
            tableRows = [];
        };

        for (const line of lines) {
            const trimmed = line.trim();

            if (!trimmed) {
                closeList();
                flushTable();
                closeParagraph();
                continue;
            }

            const codeMatch = trimmed.match(
                /^@@MSCODE(\d+)@@$/
            );

            if (codeMatch) {
                closeList();
                flushTable();
                closeParagraph();
                html += "@@MSCODE" + codeMatch[1] + "@@";
                continue;
            }

            const heading = trimmed.match(
                /^(#{1,3})\s+(.*)$/
            );

            if (heading) {
                closeList();
                flushTable();
                closeParagraph();
                const level = heading[1].length;
                html +=
                    '<h' + level + ' class="md-h' + level + '">' +
                    inlineMd(heading[2]) +
                    "</h" + level + ">";
                continue;
            }

            if (
                /^---+$/.test(trimmed) ||
                /^\*\*\*+$/.test(trimmed)
            ) {
                closeList();
                flushTable();
                closeParagraph();
                html += '<hr class="md-hr">';
                continue;
            }

            if (
                trimmed.startsWith("|") &&
                trimmed.endsWith("|")
            ) {
                closeParagraph();
                closeList();
                const cells = trimmed
                    .slice(1, -1)
                    .split("|")
                    .map(cell => cell.trim());

                /* Separator row (---) is skipped. */
                if (
                    cells.length &&
                    cells.every(cell =>
                        /^:?-{2,}:?$/.test(cell)
                    )
                ) {
                    continue;
                }

                tableRows.push(cells);
                continue;
            }

            if (/^&gt;\s?/.test(trimmed)) {
                closeList();
                flushTable();
                closeParagraph();
                html +=
                    '<blockquote class="md-quote">' +
                    inlineMd(
                        trimmed.replace(/^&gt;\s?/, "")
                    ) +
                    "</blockquote>";
                continue;
            }

            const ulMatch = trimmed.match(
                /^[-*]\s+(.*)$/
            );
            const olMatch = trimmed.match(
                /^\d+\.\s+(.*)$/
            );

            if (ulMatch || olMatch) {
                flushTable();
                closeParagraph();
                const type = ulMatch ? "ul" : "ol";
                const content = (ulMatch || olMatch)[1];

                if (inList !== type) {
                    closeList();
                    html +=
                        "<" + type + ' class="md-list">';
                    inList = type;
                }

                html += "<li>" + inlineMd(content) + "</li>";
                continue;
            }

            flushTable();
            closeList();

            if (!inParagraph) {
                html += '<p class="md-p">';
                inParagraph = true;
            } else {
                html += "<br>";
            }

            html += inlineMd(trimmed);
        }

        closeList();
        flushTable();
        closeParagraph();

        /* 4. Put the code blocks back. */
        html = html.replace(
            /@@MSCODE(\d+)@@/g,
            (match, index) => {
                const block = codeBlocks[Number(index)];

                if (!block) {
                    return "";
                }

                const label = block.lang || "code";

                return (
                    '<pre class="md-code-block">' +
                    '<div class="md-code-head"><span>' +
                    escapeHtml(label) +
                    '</span><button type="button" class="md-code-copy">Copy</button>' +
                    '<button type="button" class="md-code-panel">Panel</button></div>' +
                    "<code>" +
                    escapeHtml(block.code) +
                    "</code></pre>"
                );
            }
        );

        return html;
    } catch (error) {
        console.error("Markdown render error:", error);
        return escapeHtml(String(raw || "")).replace(
            /\n/g,
            "<br>"
        );
    }
}

async function streamChat(formData, options) {
    const onDelta =
        options && options.onDelta;
    const signal =
        options && options.signal;

    const response = await fetch(
        `${API_BASE}/chat/stream`,
        {
            method: "POST",
            body: formData,
            credentials: "include",
            signal: signal || undefined,
        }
    );

    if (!response.ok) {
        let message = "Server error: " + response.status;

        try {
            const data = await response.json();
            message =
                data.detail || data.message || message;
        } catch (error) {
            /* Keep the generic message. */
        }

        throw new Error(message);
    }

    if (!response.body) {
        throw new Error("Streaming not supported.");
    }

    const reader = response.body.getReader();
    const decoder = new TextDecoder();
    let buffer = "";
    let full = "";

    while (true) {
        const result = await reader.read();

        if (result.done) {
            break;
        }

        buffer += decoder.decode(result.value, {
            stream: true,
        });

        let index;

        while ((index = buffer.indexOf("\n\n")) >= 0) {
            const chunk = buffer.slice(0, index);
            buffer = buffer.slice(index + 2);

            const lines = chunk.split("\n");

            for (const line of lines) {
                if (line.indexOf("data:") !== 0) {
                    continue;
                }

                const payload = line.slice(5).trim();

                if (!payload) {
                    continue;
                }

                let event;

                try {
                    event = JSON.parse(payload);
                } catch (error) {
                    continue;
                }

                if (event.error) {
                    const error = new Error(event.error);
                    error.partial = full;
                    throw error;
                }

                if (event.delta) {
                    full += event.delta;

                    if (onDelta) {
                        onDelta(full);
                    }
                }

                if (event.done) {
                    return full;
                }
            }
        }
    }

    return full;
}

function getModelLabel(modelId) {
    const found = availableModels.find(
        model => model.id === modelId
    );

    return found ? found.label : modelId;
}

/* ---------- Custom providers (Phase 5.1) ----------
   A provider the user adds in Settings → Providers: ANY
   OpenAI-compatible endpoint (Groq, Together, DeepSeek,
   xAI, OpenRouter, a Gemini-compatible endpoint, or any
   other) + an API key (optional). Stored ONLY in this
   browser (localStorage) — never sent to the server
   except inside a chat request, never saved to D1,
   never logged.
   A provider entry: { id, name, baseUrl, apiKey }.
   Since Phase 5.1 the model is NOT stored with the
   provider — it is picked after selecting the provider
   (fetched /models list or a typed model ID).
   A custom model option value looks like
   "custom::<providerId>::<modelId>". */

const CUSTOM_PROVIDERS_KEY = "personalAI_customProviders";

function loadCustomProviders() {
    try {
        const raw =
            localStorage.getItem(CUSTOM_PROVIDERS_KEY);

        if (!raw) {
            return [];
        }

        const list = JSON.parse(raw);

        if (!Array.isArray(list)) {
            return [];
        }

        /* Phase 5.1: a provider is { id, name, baseUrl,
           apiKey }. Older stored entries also have a
           "models" array — it is ignored now (models
           come from the fetched list / type-in). An
           apiKey may be missing (old entries) or empty
           (keyless endpoints). */
        return list
            .filter(provider =>
                provider &&
                typeof provider.id === "string" &&
                typeof provider.name === "string" &&
                typeof provider.baseUrl === "string"
            )
            .map(provider => ({
                id: provider.id,
                name: provider.name,
                baseUrl: provider.baseUrl,
                apiKey:
                    typeof provider.apiKey === "string"
                        ? provider.apiKey
                        : "",
            }));
    } catch (error) {
        return [];
    }
}

function saveCustomProviders(list) {
    localStorage.setItem(
        CUSTOM_PROVIDERS_KEY,
        JSON.stringify(list || [])
    );
}

function findCustomProvider(providerId) {
    return loadCustomProviders().find(
        provider => provider.id === providerId
    );
}

/* "custom::<providerId>::<modelId>" → { provider, model }
   or null. Model IDs can contain ":" so split on "::". */
function parseCustomModelValue(value) {
    if (
        typeof value !== "string" ||
        !value.startsWith("custom::")
    ) {
        return null;
    }

    const rest = value.slice("custom::".length);
    const split = rest.indexOf("::");

    if (split < 0) {
        return null;
    }

    const providerId = rest.slice(0, split);
    const modelId = rest.slice(split + 2);

    const provider = findCustomProvider(providerId);

    /* Phase 5.1: any model ID is valid for an existing
       provider — models are no longer stored with it. */
    if (!provider || !modelId) {
        return null;
    }

    return { provider, model: modelId };
}

function customModelValue(providerId, modelId) {
    return "custom::" + providerId + "::" + modelId;
}

/* Remove a WHOLE custom provider (and all its models).
   Individual models cannot be removed. Built-in providers
   are never passed here. If the removed provider's model
   was selected, fall back to a built-in model. */
function removeCustomProvider(providerId) {
    const providers = loadCustomProviders().filter(
        provider => provider.id !== providerId
    );

    saveCustomProviders(providers);

    if (
        currentModel.startsWith(
            "custom::" + providerId + "::"
        )
    ) {
        /* Phase 5.1: no built-in fallback exists any
           more — no model is selected until the user
           picks another one. */
        currentModel = "";

        localStorage.setItem(
            "personalAI_model",
            currentModel
        );

        if (modelPicker) {
            populateModelPicker();
        }
    }
}

/* Append the custom-provider fields to a chat request when
   the selected model belongs to a custom provider. The key
   travels with this one request only. */
function appendCustomProviderFields(formData) {
    const parsed = parseCustomModelValue(currentModel);

    if (!parsed) {
        return;
    }

    formData.append(
        "provider_base_url",
        parsed.provider.baseUrl
    );

    formData.append(
        "provider_api_key",
        parsed.provider.apiKey
    );

    formData.append(
        "provider_model",
        parsed.model
    );
}

function populateModelPicker() {
    if (!modelPicker) {
        return;
    }

    modelPicker.innerHTML = "";

    const providers = loadCustomProviders();

    /* Phase 5.1: no built-in providers any more. With no
       custom provider at all, the picker says so and
       sending is blocked (see the chatForm submit guard). */
    if (!providers.length) {
        modelPicker.disabled = true;

        const empty = document.createElement("option");
        empty.value = "";
        empty.textContent =
            "কোনো provider নেই — Settings → Providers "
            + "থেকে যোগ করো";
        empty.disabled = true;
        empty.selected = true;
        modelPicker.appendChild(empty);
        renderModelCheckStatus();
        return;
    }

    modelPicker.disabled = false;

    /* No model picked yet: a placeholder stays selected
       until the user picks a provider + model. */
    if (!parseCustomModelValue(currentModel)) {
        const placeholder = document.createElement("option");
        placeholder.value = "";
        placeholder.textContent = "মডেল বাছো…";
        placeholder.disabled = true;
        placeholder.selected = true;
        modelPicker.appendChild(placeholder);
    }

    providers.forEach(provider => {
        const group = document.createElement("optgroup");
        group.label = provider.name;

        /* Models we already know for this provider: the
           fetched /models list (this session) and the
           currently selected model (survives reload). */
        knownModelsForProvider(provider.id).forEach(
            modelId => {
                const option =
                    document.createElement("option");

                option.value = customModelValue(
                    provider.id,
                    modelId
                );

                option.textContent = modelId;

                group.appendChild(option);
            }
        );

        /* "Pick a model" — opens the chooser (fetched
           list + type-in) for this provider. */
        const pick = document.createElement("option");
        pick.value = "__pick__::" + provider.id;
        pick.textContent = "মডেল বাছো / আইডি লিখো…";
        group.appendChild(pick);

        modelPicker.appendChild(group);
    });

    if (parseCustomModelValue(currentModel)) {
        modelPicker.value = currentModel;
    } else {
        modelPicker.value = "";
    }

    renderModelCheckStatus();
}

function knownModelsForProvider(providerId) {
    const ids = [];

    const add = modelId => {
        if (
            typeof modelId === "string" &&
            modelId.trim() &&
            ids.indexOf(modelId) < 0
        ) {
            ids.push(modelId);
        }
    };

    (providerModelsCache[providerId] || []).forEach(add);

    const parsed = parseCustomModelValue(currentModel);

    if (parsed && parsed.provider.id === providerId) {
        add(parsed.model);
    }

    return ids;
}

/* Models a provider exposes, fetched live from the
   browser (GET {base}/models). Cached for this session.
   Returns the ids, or null when the list cannot be
   fetched (CORS, no /models route, offline) — the
   model-ID type-in still works then. */
const providerModelsCache = {};

function providerModelIdsFromResponse(data) {
    const raw =
        data &&
        (Array.isArray(data.data)
            ? data.data
            : Array.isArray(data)
                ? data
                : []);

    return raw
        .map(item =>
            item && typeof item.id === "string"
                ? item.id
                : (
                    typeof item === "string"
                        ? item
                        : ""
                )
        )
        .map(id => id.trim())
        .filter(Boolean);
}

async function fetchProviderModels(provider) {
    const cached = providerModelsCache[provider.id];

    if (cached) {
        return cached;
    }

    const base =
        (provider.baseUrl || "").replace(/\/+$/, "");

    const headers = {};

    if ((provider.apiKey || "").trim()) {
        headers["Authorization"] =
            "Bearer " + provider.apiKey;
    }

    try {
        const controller = new AbortController();
        const timer = setTimeout(
            () => controller.abort(),
            15000
        );

        let response;

        try {
            response = await fetch(base + "/models", {
                method: "GET",
                headers,
                signal: controller.signal,
            });
        } finally {
            clearTimeout(timer);
        }

        if (!response.ok) {
            return null;
        }

        const ids = providerModelIdsFromResponse(
            await response.json()
        );

        if (!ids.length) {
            return null;
        }

        providerModelsCache[provider.id] = ids;
        return ids;
    } catch (error) {
        return null;
    }
}

/* ---------- Model chooser (Phase 5.1) ----------
   A small panel under the composer: pick a model for a
   custom provider from its fetched /models list, or type
   any model ID. Built once, shown on demand. */

let modelChooserEl = null;
let modelChooserProviderId = null;

function buildModelChooser() {
    if (modelChooserEl || !chatForm) {
        return;
    }

    const panel = document.createElement("div");
    panel.className = "model-chooser";
    panel.id = "modelChooser";
    panel.hidden = true;

    const head = document.createElement("div");
    head.className = "model-chooser-head";

    const title = document.createElement("div");
    title.className = "model-chooser-title";
    title.id = "modelChooserTitle";
    title.textContent = "মডেল বাছো";

    const closeBtn = document.createElement("button");
    closeBtn.type = "button";
    closeBtn.className = "model-chooser-close";
    closeBtn.textContent = "✕";
    closeBtn.title = "Close";
    closeBtn.addEventListener("click", closeModelChooser);

    head.appendChild(title);
    head.appendChild(closeBtn);
    panel.appendChild(head);

    const listLabel = document.createElement("label");
    listLabel.className = "model-chooser-label";
    listLabel.textContent = "মডেলের লিস্ট";
    panel.appendChild(listLabel);

    /* Phase 5.2: search the fetched model list live —
       "muse" shows only Muse models, ":free" only free
       ones. Filters the options below as you type. */
    const searchInput = document.createElement("input");
    searchInput.type = "text";
    searchInput.className = "model-chooser-input";
    searchInput.id = "modelChooserSearch";
    searchInput.placeholder =
        "মডেল খুঁজো… (যেমন: muse)";
    searchInput.setAttribute(
        "aria-label",
        "Search models"
    );
    searchInput.addEventListener("input", () => {
        renderChooserListOptions();
    });
    panel.appendChild(searchInput);

    const listRow = document.createElement("div");
    listRow.className = "model-chooser-row";

    const listSelect = document.createElement("select");
    listSelect.className = "model-chooser-select";
    listSelect.id = "modelChooserList";

    const retryBtn = document.createElement("button");
    retryBtn.type = "button";
    retryBtn.className = "personal-ai-settings-action";
    retryBtn.textContent = "আবার লোড করো";
    retryBtn.addEventListener("click", () => {
        if (!modelChooserProviderId) {
            return;
        }

        const provider = findCustomProvider(
            modelChooserProviderId
        );

        if (provider) {
            loadModelChooserList(provider, true);
        }
    });

    listRow.appendChild(listSelect);
    listRow.appendChild(retryBtn);
    panel.appendChild(listRow);

    const note = document.createElement("div");
    note.className = "model-chooser-note";
    note.id = "modelChooserNote";
    panel.appendChild(note);

    const typeLabel = document.createElement("label");
    typeLabel.className = "model-chooser-label";
    typeLabel.textContent = "অথবা মডেল আইডি লিখো";
    panel.appendChild(typeLabel);

    const typeRow = document.createElement("div");
    typeRow.className = "model-chooser-row";

    const typeInput = document.createElement("input");
    typeInput.type = "text";
    typeInput.className = "model-chooser-input";
    typeInput.id = "modelChooserInput";
    typeInput.placeholder =
        "যেমন: llama-3.3-70b-versatile";
    typeInput.setAttribute("aria-label", "Model ID");

    const useBtn = document.createElement("button");
    useBtn.type = "button";
    useBtn.className = "personal-ai-settings-action";
    useBtn.textContent = "ব্যবহার করো";
    useBtn.addEventListener("click", () => {
        const provider = findCustomProvider(
            modelChooserProviderId
        );

        if (!provider) {
            return;
        }

        const modelId = typeInput.value.trim();

        if (!modelId) {
            note.textContent = "একটা মডেল আইডি লিখো।";
            return;
        }

        chooseCustomModel(provider, modelId);
    });

    typeRow.appendChild(typeInput);
    typeRow.appendChild(useBtn);
    panel.appendChild(typeRow);

    /* Phase 5.2: live-check result for the selected
       model — shown beside the selection, with a retry
       when the check fails. Hidden until a model has
       been checked. */
    const statusEl = document.createElement("div");
    statusEl.className = "model-chooser-status";
    statusEl.id = "modelChooserStatus";
    statusEl.hidden = true;

    const statusText = document.createElement("span");
    statusText.className = "model-chooser-status-text";
    statusText.id = "modelChooserStatusText";
    statusEl.appendChild(statusText);

    const statusRetry = document.createElement("button");
    statusRetry.type = "button";
    statusRetry.className = "model-chooser-retry";
    statusRetry.id = "modelChooserStatusRetry";
    statusRetry.textContent = "আবার চেক করো";
    statusRetry.hidden = true;
    statusRetry.addEventListener("click", () => {
        const parsed =
            parseCustomModelValue(currentModel);

        if (parsed) {
            runModelCheck(parsed.provider, parsed.model);
        }
    });
    statusEl.appendChild(statusRetry);

    panel.appendChild(statusEl);

    listSelect.addEventListener("change", () => {
        const provider = findCustomProvider(
            modelChooserProviderId
        );

        if (!provider || !listSelect.value) {
            return;
        }

        chooseCustomModel(provider, listSelect.value);
    });

    chatForm.parentNode.insertBefore(
        panel,
        chatForm.nextSibling
    );

    modelChooserEl = panel;
}

function chooseCustomModel(provider, modelId) {
    setModel(customModelValue(provider.id, modelId));
    populateModelPicker();

    /* Phase 5.2: keep the chooser open so the
       live-check result is visible beside the
       selection — the user closes it with ✕. */
    runModelCheck(provider, modelId);
}

/* Phase 5.2: the full fetched list for the provider
   whose chooser is open. The search box filters this
   in place — never the provider, never the server. */
let modelChooserListIds = [];

function renderChooserListOptions() {
    const listEl =
        document.getElementById("modelChooserList");
    const noteEl =
        document.getElementById("modelChooserNote");
    const searchEl =
        document.getElementById("modelChooserSearch");

    if (!listEl || !noteEl) {
        return;
    }

    const query = searchEl
        ? searchEl.value.trim().toLowerCase()
        : "";

    /* Case-insensitive substring match on the model ID
       ("muse" → all Muse models, ":free" → free ones). */
    const filtered = query
        ? modelChooserListIds.filter(modelId =>
            modelId.toLowerCase().indexOf(query) >= 0
        )
        : modelChooserListIds.slice();

    listEl.innerHTML = "";
    listEl.disabled = false;

    const placeholder = document.createElement("option");
    placeholder.value = "";
    placeholder.textContent = "একটা মডেল বাছো…";
    placeholder.selected = true;
    listEl.appendChild(placeholder);

    filtered.forEach(modelId => {
        const option = document.createElement("option");
        option.value = modelId;
        option.textContent = modelId;
        listEl.appendChild(option);
    });

    if (!filtered.length) {
        const none = document.createElement("option");
        none.value = "";
        none.textContent = "কোনো মডেল মেলেনি";
        none.disabled = true;
        listEl.appendChild(none);

        noteEl.textContent =
            "কোনো মডেল মেলেনি — অন্য কিছু লিখে দেখো।";
        return;
    }

    noteEl.textContent =
        filtered.length + "টা মডেল পাওয়া গেছে।";
}

/* ---------- Model live check (Phase 5.2) ----------
   Probes the selected model once with a 1-token request
   to /check-model. The result is a status display only —
   it never blocks sending a message. A probe for an
   older selection is ignored when a newer one exists. */

let modelCheckSeq = 0;
let modelCheckState = null;

function renderModelCheckStatus() {
    const parsed = parseCustomModelValue(currentModel);
    const state = modelCheckState;

    /* Picker pill: only when the last check is for the
       currently selected model. */
    if (modelCheckDot) {
        if (
            !parsed ||
            !state ||
            state.value !== currentModel
        ) {
            modelCheckDot.hidden = true;
        } else {
            modelCheckDot.hidden = false;
            modelCheckDot.className =
                "model-check-dot " + state.status;
            modelCheckDot.textContent =
                state.status === "ok"
                    ? "চালু আছে"
                    : state.status === "checking"
                        ? "চেক হচ্ছে…"
                        : "চলছে না";
            modelCheckDot.title = state.message;
        }
    }

    /* Chooser status: only while the chooser is open for
       the same provider as the checked model. */
    const statusEl =
        document.getElementById("modelChooserStatus");
    const statusTextEl =
        document.getElementById("modelChooserStatusText");
    const statusRetryEl =
        document.getElementById(
            "modelChooserStatusRetry"
        );

    if (!statusEl || !statusTextEl || !statusRetryEl) {
        return;
    }

    if (
        !parsed ||
        !state ||
        state.value !== currentModel ||
        modelChooserProviderId !== parsed.provider.id ||
        !modelChooserEl ||
        modelChooserEl.hidden
    ) {
        statusEl.hidden = true;
        return;
    }

    statusEl.hidden = false;
    statusEl.className =
        "model-chooser-status " + state.status;

    statusTextEl.textContent =
        parsed.model + " — " + state.message;

    statusRetryEl.hidden = state.status !== "error";
}

async function runModelCheck(provider, modelId) {
    const value = customModelValue(provider.id, modelId);
    const seq = ++modelCheckSeq;

    modelCheckState = {
        value,
        status: "checking",
        message: "চেক হচ্ছে…",
    };
    renderModelCheckStatus();

    let data = null;

    try {
        data = await apiRequest("/check-model", {
            method: "POST",
            body: makeFormData({
                provider_base_url: provider.baseUrl,
                provider_api_key: provider.apiKey,
                provider_model: modelId,
            }),
        });
    } catch (error) {
        /* Server unreachable — the check failed, not
           necessarily the model. The chat itself will
           say so too when he sends a message. */
        data = null;
    }

    /* A newer selection superseded this probe. */
    if (seq !== modelCheckSeq) {
        return;
    }

    if (data && data.ok) {
        modelCheckState = {
            value,
            status: "ok",
            message: "চালু আছে",
        };
    } else {
        modelCheckState = {
            value,
            status: "error",
            message:
                (data && data.error) ||
                "সাড়া দিচ্ছে না — একটু পরে আবার চেষ্টা "
                + "করো।",
        };
    }

    renderModelCheckStatus();
}

async function loadModelChooserList(provider, force) {
    const listEl =
        document.getElementById("modelChooserList");
    const noteEl =
        document.getElementById("modelChooserNote");

    if (!listEl || !noteEl) {
        return;
    }

    if (force) {
        delete providerModelsCache[provider.id];
    }

    /* Phase 5.2: a fresh list clears the old one and
       the search box, so a stale filter can never show
       another provider's models. */
    modelChooserListIds = [];

    const searchEl =
        document.getElementById("modelChooserSearch");

    if (searchEl) {
        searchEl.value = "";
    }

    listEl.innerHTML = "";
    listEl.disabled = true;

    const loading = document.createElement("option");
    loading.value = "";
    loading.textContent = "লোড হচ্ছে…";
    listEl.appendChild(loading);

    noteEl.textContent = "";

    const ids = await fetchProviderModels(provider);

    listEl.innerHTML = "";
    listEl.disabled = false;

    if (!ids || !ids.length) {
        const none = document.createElement("option");
        none.value = "";
        none.textContent = "লিস্ট আনা যায়নি";
        listEl.appendChild(none);
        listEl.disabled = true;

        noteEl.textContent =
            "এই provider থেকে মডেলের লিস্ট আনা যায়নি "
            + "(কিছু provider ব্রাউজার থেকে সরাসরি লিস্ট "
            + "দেয় না)। নিচে মডেল আইডি লিখে ব্যবহার করো।";
        return;
    }

    /* Phase 5.2: keep the full list for the search box;
       the options (and the count) render from it. */
    modelChooserListIds = ids.slice();
    renderChooserListOptions();
}

function openModelChooser(providerId) {
    const provider = findCustomProvider(providerId);

    if (!provider) {
        return;
    }

    buildModelChooser();

    modelChooserProviderId = providerId;

    const titleEl =
        document.getElementById("modelChooserTitle");

    if (titleEl) {
        titleEl.textContent =
            provider.name + " — মডেল বাছো";
    }

    const inputEl =
        document.getElementById("modelChooserInput");

    if (inputEl) {
        inputEl.value = "";
    }

    modelChooserEl.hidden = false;

    loadModelChooserList(provider, false);

    /* Phase 5.2: if this provider's model was already
       checked, show its status again. */
    renderModelCheckStatus();
}

function closeModelChooser() {
    if (modelChooserEl) {
        modelChooserEl.hidden = true;
    }

    modelChooserProviderId = null;
}

/* Phase 5.1: is a chat possible right now? Returns null
   when a custom model is selected, otherwise what to
   tell the user + where to send them. */
function requireModelSelected() {
    const providers = loadCustomProviders();

    if (!providers.length) {
        return {
            message:
                "কোনো provider যোগ করা হয়নি — আগে "
                + "Settings → Providers থেকে একটা provider "
                + "যোগ করো।",
            openSettings: true,
        };
    }

    if (!parseCustomModelValue(currentModel)) {
        return {
            message:
                "কোনো মডেল সিলেক্ট করা হয়নি — মডেল "
                + "পিকার থেকে provider বেছে মডেল আইডি "
                + "লিখো বা লিস্ট থেকে বাছো।",
            openChooserFor: providers[0].id,
        };
    }

    return null;
}

async function loadModels() {
    try {
        const data = await apiRequest("/models");

        /* Phase 5.1: /models returns no built-in models
           any more (empty list). availableModels stays
           empty; only a saved custom model survives. */
        if (data && Array.isArray(data.models)) {
            availableModels = data.models;
        }

        if (!parseCustomModelValue(currentModel)) {
            currentModel = "";

            localStorage.setItem(
                "personalAI_model",
                currentModel
            );
        }
    } catch (error) {
        console.error("Load models error:", error);
    }

    populateModelPicker();
}

function setModel(modelId) {
    /* Phase 5.1: there are no built-in models any more —
       only a valid custom-provider value can be set. */
    if (
        typeof modelId !== "string" ||
        !parseCustomModelValue(modelId)
    ) {
        return;
    }

    currentModel = modelId;

    localStorage.setItem(
        "personalAI_model",
        currentModel
    );

    const chat = getCurrentChat();

    if (chat && chat.id) {
        chatModels[String(chat.id)] = currentModel;

        localStorage.setItem(
            "personalAI_chatModels",
            JSON.stringify(chatModels)
        );
    }
}

function applyChatModel() {
    const chat = getCurrentChat();

    if (
        chat &&
        chat.id &&
        chatModels[String(chat.id)]
    ) {
        const saved = chatModels[String(chat.id)];

        /* Phase 5.1: only a valid custom-provider model
           can be restored for a chat. */
        if (parseCustomModelValue(saved)) {
            currentModel = saved;
        }
    }

    if (modelPicker) {
        modelPicker.value = currentModel;
    }
}

function showStopButton() {
    if (stopBtn) {
        stopBtn.style.display = "inline-flex";
    }
}

function hideStopButton() {
    if (stopBtn) {
        stopBtn.style.display = "none";
    }
}

/* Tab title: "Working..." while a reply generates, "MS GPT"
   as soon as it finishes (done / stopped / error). The app
   never managed the title before, so a stuck title could
   never clear itself — now every path resets it. */
function setWorkingTitle() {
    document.title = "Working... — MS GPT";
}

function resetTitle() {
    document.title = "MS GPT";
}

document.title = "MS GPT";

if (modelPicker) {
    modelPicker.addEventListener(
        "change",
        () => {
            const value = modelPicker.value;

            /* "Pick a model" for a provider: open the
               chooser (fetched list + type-in) instead of
               setting a model. */
            if (value.startsWith("__pick__::")) {
                openModelChooser(
                    value.slice("__pick__::".length)
                );

                /* Back to the current selection. */
                if (parseCustomModelValue(currentModel)) {
                    modelPicker.value = currentModel;
                } else {
                    modelPicker.value = "";
                }

                return;
            }

            setModel(value);

            /* Phase 5.2: selecting a model from the
               picker probes it live (status by the
               picker) — never blocks sending. */
            const parsed = parseCustomModelValue(value);

            if (parsed) {
                runModelCheck(parsed.provider, parsed.model);
            }
        }
    );
}

if (modelCheckDot) {
    /* Phase 5.2: tapping the status pill reopens the
       model chooser for the current model's provider. */
    modelCheckDot.addEventListener(
        "click",
        () => {
            const parsed =
                parseCustomModelValue(currentModel);

            if (parsed) {
                openModelChooser(parsed.provider.id);
            }
        }
    );
}

if (stopBtn) {
    stopBtn.addEventListener(
        "click",
        () => {
            if (streamController) {
                streamController.abort();
            }
        }
    );
}

/* Copy button inside rendered code blocks. */
(function () {
    const messagesEl =
        document.getElementById("messages");

    if (!messagesEl) {
        return;
    }

    messagesEl.addEventListener(
        "click",
        async event => {
            /* PHASE 4 — open a code block in the
               artifact panel. */
            const panelBtn =
                event.target &&
                event.target.closest
                    ? event.target.closest(
                        ".md-code-panel"
                    )
                    : null;

            if (panelBtn) {
                const pre =
                    panelBtn.closest(".md-code-block");

                const code =
                    pre
                        ? pre.querySelector("code")
                        : null;

                const langEl =
                    pre
                        ? pre.querySelector(
                            ".md-code-head span"
                        )
                        : null;

                if (code) {
                    p4OpenArtifact(
                        langEl
                            ? langEl.textContent
                            : "code",
                        code.textContent || ""
                    );
                }

                return;
            }

            const btn =
                event.target &&
                event.target.closest
                    ? event.target.closest(
                        ".md-code-copy"
                    )
                    : null;

            if (!btn) {
                return;
            }

            const pre =
                btn.closest(".md-code-block");

            const code =
                pre
                    ? pre.querySelector("code")
                    : null;

            if (!code) {
                return;
            }

            try {
                await navigator.clipboard.writeText(
                    code.textContent || ""
                );

                btn.textContent = "Copied";

                setTimeout(
                    () => {
                        btn.textContent = "Copy";
                    },
                    1500
                );
            } catch (error) {
                btn.textContent = "Failed";
            }
        }
    );
})();

loadModels();

/* =========================================================
   ADD MESSAGE
   ========================================================= */

function addMessage(
    type,
    text,
    imageUrl = null,
    shouldScroll = true,
    createdAt = null,
    file = null
) {

    if (!createdAt) {
        createdAt =
            new Date().toISOString();
    }
    const welcome =
        document.getElementById(
            "welcome"
        );

    if (welcome) {
        welcome.remove();
    }

    const message =
        document.createElement(
            "div"
        );

    message.className =
        `message ${
            type === "user"
                ? "user-message"
                : "ai-message"
        }`;

    const avatar =
        type === "user"
            ? "You"
            : "AI";

    message.innerHTML = `
        <div class="avatar">
            ${avatar}
        </div>

        <div class="message-content">

            <div class="message-name">
                ${
                    type === "user"
                        ? "You"
                        : "MS GPT"
                }
            </div>

            <div class="message-text"></div>
            <div class="message-timestamp"></div>
                        ${
                type === "ai"
                    ? `
<div class="ai-message-actions">

    <button
        class="copy-message-btn message-action-btn"
        type="button"
        title="Copy"
        aria-label="Copy"
    >
        <svg viewBox="0 0 24 24" aria-hidden="true">
            <rect x="8" y="8" width="11" height="11" rx="2"></rect>
            <path d="M5 15V6a2 2 0 0 1 2-2h9"></path>
        </svg>
        <span>Copy</span>
    </button>

    <button
        class="copy-message-btn read-aloud-message-btn message-action-btn"
        type="button"
        title="Read aloud"
        aria-label="Read aloud"
    >
        <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M4 10v4h4l5 4V6L8 10H4z"></path>
            <path d="M16 9a4 4 0 0 1 0 6"></path>
            <path d="M18.5 6.5a8 8 0 0 1 0 11"></path>
        </svg>
        <span>Read</span>
    </button>

    <button
        class="regenerate-message-btn message-action-btn"
        type="button"
        title="Regenerate"
        aria-label="Regenerate"
    >
        <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M20 11a8 8 0 0 0-14.9-3"></path>
            <path d="M5 4v4h4"></path>
            <path d="M4 13a8 8 0 0 0 14.9 3"></path>
            <path d="M19 20v-4h-4"></path>
        </svg>
        <span>Regenerate</span>
    </button>

    <button
        class="branch-message-btn message-action-btn"
        type="button"
        title="Branch from here"
        aria-label="Branch from here"
    >
        <svg viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="6" cy="6" r="2.4"></circle>
            <circle cx="6" cy="18" r="2.4"></circle>
            <circle cx="18" cy="8" r="2.4"></circle>
            <path d="M6 8.4v7.2"></path>
            <path d="M18 10.4c0 4.5-6 3.5-9.5 5.5"></path>
        </svg>
        <span>Branch</span>
    </button>

</div>
                    `
                    : `
<div class="user-message-actions">

    <button
        class="edit-message-btn message-action-btn"
        type="button"
        title="Edit message"
        aria-label="Edit message"
    >
        <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M4 20h4L19 9l-4-4L4 16v4z"></path>
            <path d="m13.5 6.5 4 4"></path>
        </svg>
        <span>Edit</span>
    </button>

    <button
        class="branch-message-btn message-action-btn"
        type="button"
        title="Branch from here"
        aria-label="Branch from here"
    >
        <svg viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="6" cy="6" r="2.4"></circle>
            <circle cx="6" cy="18" r="2.4"></circle>
            <circle cx="18" cy="8" r="2.4"></circle>
            <path d="M6 8.4v7.2"></path>
            <path d="M18 10.4c0 4.5-6 3.5-9.5 5.5"></path>
        </svg>
        <span>Branch</span>
    </button>

</div>
                    `
            }
        </div>
    `;

    const textElement =
        message.querySelector(
            ".message-text"
        );

    if (text) {
        if (type === "ai") {
            textElement.innerHTML =
                renderMarkdown(text);
        } else {
            textElement.textContent =
                text;
        }
    }
const timestampElement =
    message.querySelector(
        ".message-timestamp"
    );

if (timestampElement && createdAt) {

    const date =
        new Date(
            createdAt.replace(" ", "T") + "Z"
        );

    if (!isNaN(date.getTime())) {

        timestampElement.textContent =
            date.toLocaleString(
                "en-US",
                {
                    day: "2-digit",
                    month: "short",
                    year: "numeric",
                    hour: "numeric",
                    minute: "2-digit",
                    hour12: true
                }
            );
    }
}

if (timestampElement) {
    timestampElement.style.display =
        messageTimestampEnabled
            ? ""
            : "none";
}

    /* IMAGE */
    if (imageUrl) {

        const img =
            document.createElement(
                "img"
            );

        img.src =
            imageUrl;

        img.className =
            "chat-image";

        img.alt =
            "Uploaded image";

        message
            .querySelector(
                ".message-content"
            )
            .appendChild(
                img
            );
    }

    /* FILE (Phase 6 — R2 stored file). The download URL is
       fetched fresh on click, so it never goes stale. */
    if (file && file.id) {
        appendFileDownloadLink(message, file);
    }

    /* EDIT USER MESSAGE */
    if (type === "user") {

        const editBtn =
            message.querySelector(
                ".edit-message-btn"
            );

        if (editBtn) {

            editBtn.addEventListener(
                "click",
                () => {

                    const chat =
                        getCurrentChat();

                    if (
                        !chat ||
                        !Array.isArray(chat.messages)
                    ) {
                        return;
                    }

                    const renderedMessages =
                        Array.from(
                            messages.querySelectorAll(
                                ".message"
                            )
                        );

                    const messageIndex =
                        renderedMessages.indexOf(
                            message
                        );

                    if (
                        messageIndex < 0 ||
                        !chat.messages[messageIndex]
                    ) {
                        return;
                    }

                    const editedMessage =
                        chat.messages[
                            messageIndex
                        ];

                    if (
                        editedMessage.role !== "user"
                    ) {
                        return;
                    }

                    editingMessageIndex =
                        messageIndex;

                    messageInput.value =
                        editedMessage.content || "";

                    messageInput.style.height =
                        "auto";

                    messageInput.style.height =
                        Math.min(
                            messageInput.scrollHeight,
                            180
                        ) + "px";

                    messageInput.focus();

                    editBtn.textContent =
                        "✏️ Editing...";
                }
            );
        }
    }

    /* COPY + REGENERATE BUTTONS */
    if (type === "ai") {

        const copyBtn =
            message.querySelector(
                ".copy-message-btn"
            );

        const readAloudBtn =
            message.querySelector(
                 ".read-aloud-message-btn"
            );
if (readAloudBtn) {
    readAloudBtn.addEventListener(
        "click",
        () => {
            if (!("speechSynthesis" in window)) {
                alert(
                    "এই browser-এ voice reply support নেই।"
                );
                return;
            }

            speechSynthesis.cancel();

            const utterance =
                new SpeechSynthesisUtterance(
                    textElement.textContent || ""
                );

            utterance.lang = "bn-BD";
            utterance.rate = 1;
            utterance.pitch = 1;

readAloudBtn.innerHTML = `
    <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="7" y="7" width="10" height="10" rx="2"></rect>
    </svg>
    <span>Stop</span>
`;

            utterance.onend = () => {
readAloudBtn.innerHTML = `
    <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M4 10v4h4l5 4V6L8 10H4z"></path>
        <path d="M16 9a4 4 0 0 1 0 6"></path>
        <path d="M18.5 6.5a8 8 0 0 1 0 11"></path>
    </svg>
    <span>Read</span>
`;
            };

            utterance.onerror = () => {
readAloudBtn.innerHTML = `
    <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M4 10v4h4l5 4V6L8 10H4z"></path>
        <path d="M16 9a4 4 0 0 1 0 6"></path>
        <path d="M18.5 6.5a8 8 0 0 1 0 11"></path>
    </svg>
    <span>Read</span>
`;
            };

            speechSynthesis.speak(
                utterance
            );
        }
    );
}

        const regenerateBtn =
            message.querySelector(
                ".regenerate-message-btn"
            );

        /* COPY */
        copyBtn.addEventListener(
            "click",
            async () => {

                try {

                    await navigator.clipboard.writeText(
                        textElement.textContent || ""
                    );

copyBtn.innerHTML = `
    <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="m5 12 4 4L19 6"></path>
    </svg>
    <span>Copied</span>
`;

                    setTimeout(
                        () => {
copyBtn.innerHTML = `
    <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="8" y="8" width="11" height="11" rx="2"></rect>
        <path d="M5 15V6a2 2 0 0 1 2-2h9"></path>
    </svg>
    <span>Copy</span>
`;
                        },
                        1500
                    );

                } catch (error) {

                    console.error(
                        "Copy failed:",
                        error
                    );

                    copyBtn.textContent =
                        "❌ Failed";
                }
            }
        );

        /* REGENERATE */
        regenerateBtn.addEventListener(
            "click",
            async () => {

                await regenerateMessage(
                    message
                );

            }
        );
    }

    /* PHASE 3 — BRANCH BUTTON (user + AI messages) */
    const branchBtn =
        message.querySelector(
            ".branch-message-btn"
        );

    if (branchBtn) {

        branchBtn.addEventListener(
            "click",
            () => {

                const chat =
                    getCurrentChat();

                if (
                    !chat ||
                    !Array.isArray(chat.messages)
                ) {
                    return;
                }

                const renderedMessages =
                    Array.from(
                        messages.querySelectorAll(
                            ".message"
                        )
                    );

                const messageIndex =
                    renderedMessages.indexOf(
                        message
                    );

                if (
                    messageIndex < 0 ||
                    !chat.messages[messageIndex]
                ) {
                    return;
                }

                branchChat(
                    chat,
                    chat.messages[messageIndex]
                );
            }
        );
    }

    messages.appendChild(
        message
    );

    if (shouldScroll) {
        scrollToBottom();
    }
    applyFontSize();
    return message;
}
/* =========================================================
   IMAGE LIGHTBOX
   ========================================================= */

function openImageLightbox(src) {

    let lightbox =
        document.getElementById(
            "imageLightbox"
        );

    if (!lightbox) {

        lightbox =
            document.createElement("div");

        lightbox.id =
            "imageLightbox";

        lightbox.className =
            "image-lightbox";

        lightbox.innerHTML = `
            <button
                type="button"
                class="image-lightbox-close"
                aria-label="Close"
            >
                ×
            </button>

            <img
                src=""
                alt="Full size image"
            >
        `;

        document.body.appendChild(
            lightbox
        );

        lightbox.addEventListener(
            "click",
            event => {

                if (
                    event.target === lightbox
                ) {
                    closeImageLightbox();
                }
            }
        );

        lightbox
            .querySelector(
                ".image-lightbox-close"
            )
            .addEventListener(
                "click",
                closeImageLightbox
            );
    }

    lightbox.querySelector("img").src =
        src;

    lightbox.classList.add(
        "active"
    );

    document.body.style.overflow =
        "hidden";
}


function closeImageLightbox() {

    const lightbox =
        document.getElementById(
            "imageLightbox"
        );

    if (!lightbox) {
        return;
    }

    lightbox.classList.remove(
        "active"
    );

    document.body.style.overflow =
        "";
}


document.addEventListener(
    "keydown",
    event => {

        if (event.key === "Escape") {
            closeImageLightbox();
        }
    }
);


/* Make chat images clickable */
document.addEventListener(
    "click",
    event => {

        const image =
            event.target.closest(
                ".chat-image"
            );

        if (!image) {
            return;
        }

        openImageLightbox(
            image.src
        );
    }
);
/* =========================================================
   LOADING MESSAGE
   ========================================================= */

function addLoadingMessage() {

    const welcome =
        document.getElementById(
            "welcome"
        );

    if (welcome) {
        welcome.remove();
    }

    const message =
        document.createElement(
            "div"
        );

    message.className =
        "message ai-message";

    message.innerHTML = `
        <div class="avatar">
            AI
        </div>

        <div class="message-content">

            <div class="message-name">
                MS GPT
            </div>

            <div class="message-text typing">
                <span class="thinking-dots">
                    <span></span>
                    <span></span>
                    <span></span>
                </span>
            </div>

        </div>
    `;

    messages.appendChild(
        message
    );

    scrollToBottom();

    return message;
}

/* =========================================================
   SAVE MESSAGE TO CLOUD
   ========================================================= */

async function saveMessageToCloud(
    chatId,
    role,
    content
) {

    return await apiRequest(
        `/chats/${encodeURIComponent(chatId)}/messages`,
        {
            method: "POST",
            body: makeFormData({
                role,
                content
            })
        }
    );
}

/* =========================================================
   PHASE 6 — R2 STORED FILES
   ========================================================= */
/* Link an R2 file (from /upload-file or /chat-image) to a
   saved message, so it can be downloaded later. Never
   throws: a storage problem must never break the chat. */
async function linkChatFile(
    chatId,
    messageId,
    fileInfo
) {

    if (
        !fileInfo ||
        !fileInfo.r2_key
    ) {
        return null;
    }

    try {

        const data =
            await apiRequest(
                `/chats/${encodeURIComponent(chatId)}/files`,
                {
                    method: "POST",
                    body: makeFormData({
                        message_id: messageId,
                        r2_key: fileInfo.r2_key,
                        filename: fileInfo.filename || "",
                        size_bytes: fileInfo.size_bytes || 0,
                        mime_type: fileInfo.mime_type || ""
                    })
                }
            );

        return (data && data.file) || null;

    } catch (error) {

        console.error(
            "Link file error:",
            error
        );

        return null;
    }
}

function formatFileSize(bytes) {

    const size =
        Number(bytes) || 0;

    if (size < 1024) {
        return size + " B";
    }

    if (size < 1024 * 1024) {
        return (size / 1024).toFixed(1) + " KB";
    }

    return (size / (1024 * 1024)).toFixed(1) + " MB";
}

/* Append a "download" button for a stored file under a
   rendered message. The URL is fetched fresh on click
   (presigned URLs expire after 15 minutes). */
function appendFileDownloadLink(
    messageElement,
    file
) {

    if (
        !messageElement ||
        !file ||
        !file.id
    ) {
        return;
    }

    const content =
        messageElement.querySelector(
            ".message-content"
        );

    if (!content) {
        return;
    }

    if (
        content.querySelector(
            ".file-download-link"
        )
    ) {
        return;
    }

    const fileBtn =
        document.createElement(
            "button"
        );

    fileBtn.type = "button";
    fileBtn.className = "file-download-link";
    fileBtn.dataset.fileId = String(file.id);
    fileBtn.textContent =
        `📎 ${file.filename || "File"} ` +
        `(${formatFileSize(file.size_bytes)}) — ডাউনলোড`;

    fileBtn.addEventListener(
        "click",
        () => {
            downloadChatFile(file.id);
        }
    );

    content.appendChild(fileBtn);
}

async function downloadChatFile(fileId) {

    try {

        const data =
            await apiRequest(
                `/files/${encodeURIComponent(fileId)}/download`
            );

        if (data && data.download_url) {
            window.open(
                data.download_url,
                "_blank"
            );

            return;
        }

        throw new Error(
            "Download link পাওয়া যায়নি।"
        );

    } catch (error) {

        alert(
            error.message ||
            "Download করা যায়নি।"
        );
    }
}

/* =========================================================
   PHASE 3 — BRANCH CHAT
   ========================================================= */

async function branchChat(chat, messageObj) {

    if (!messageObj) {
        return;
    }

    /* Private chats live only in memory — branch locally. */
    if (
        String(chat.id).startsWith("private-")
    ) {

        const index =
            chat.messages.indexOf(messageObj);

        if (index < 0) {
            return;
        }

        const branched = {
            id:
                "private-" +
                Date.now(),

            title:
                (chat.title || "Private Chat") +
                " (Branch)",

            pinned: 0,

            folder_id: null,

            messages:
                chat.messages.slice(0, index + 1)
        };

        chats.unshift(branched);

        setCurrentChat(branched.id);

        conversationHistory =
            branched.messages.map(item => ({
                role: item.role,
                content: item.content
            }));


        renderMessages(branched);

        cacheChats();

        renderChatList();

        return;
    }

    if (!messageObj.id) {

        alert(
            "এই মেসেজটি এখনো save হয়নি। একটু পরে চেষ্টা করো।"
        );

        return;
    }

    try {

        const data =
            await apiRequest(
                `/chats/${encodeURIComponent(chat.id)}/branch`,
                {
                    method: "POST",
                    body: makeFormData({
                        message_id:
                            String(messageObj.id)
                    })
                }
            );

        const remote =
            data.chat;

        if (!remote) {
            throw new Error("Branch create failed");
        }

        const branched = {
            id: remote.id,
            title:
                remote.title ||
                "New Chat",
            pinned:
                Number(remote.pinned) || 0,
            folder_id:
                remote.folder_id ?? null,
            messages: []
        };

        chats.unshift(branched);

        setCurrentChat(branched.id);

        cacheChats();

        renderChatList();

        await openChat(branched.id);

    } catch (error) {

        console.error(
            "Branch error:",
            error
        );

        alert(
            "Branch করা যায়নি।"
        );
    }
}


/* =========================================================
   PHASE 3 — SUGGESTED FOLLOW-UPS
   ========================================================= */

function fallbackFollowUps(userText, aiReply) {

    if (
        isBengaliText(userText) ||
        isBengaliText(aiReply)
    ) {
        return [
            "আরও বিস্তারিত বলো",
            "একটা উদাহরণ দাও",
            "এরপর কী করবো?",
        ];
    }

    return [
        "Tell me more",
        "Give an example",
        "What should I do next?",
    ];
}

async function attachFollowUps(
    aiElement,
    userText,
    aiReply
) {

    if (!aiElement) {
        return;
    }

    const content =
        aiElement.querySelector(
            ".message-content"
        );

    if (!content) {
        return;
    }

    let suggestions =
        fallbackFollowUps(userText, aiReply);

    try {

        const data =
            await apiRequest(
                "/suggest-followups",
                {
                    method: "POST",
                    body: makeFormData({
                        message: userText || "",
                        reply: aiReply || "",
                        /* The model being chatted with just
                           answered, so it works — use it for
                           follow-ups instead of the flaky
                           tiny title model. */
                        model: currentModel
                    })
                }
            );

        if (
            Array.isArray(data.follow_ups) &&
            data.follow_ups.length
        ) {
            suggestions =
                data.follow_ups.slice(0, 3);
        }

    } catch (error) {

        console.error(
            "Follow-ups failed:",
            error
        );
    }

    if (
        !aiElement.isConnected ||
        content.querySelector(".followup-chips")
    ) {
        return;
    }

    const wrap =
        document.createElement("div");
    wrap.className = "followup-chips";

    suggestions.forEach(text => {

        const chip =
            document.createElement("button");
        chip.type = "button";
        chip.className = "followup-chip";
        chip.textContent = text;

        chip.addEventListener(
            "click",
            () => {
                messageInput.value = text;
                messageInput.style.height = "auto";
                messageInput.focus();

                if (chatForm) {
                    chatForm.requestSubmit();
                }
            }
        );

        wrap.appendChild(chip);
    });

    const dismiss =
        document.createElement("button");
    dismiss.type = "button";
    dismiss.className = "followup-dismiss";
    dismiss.textContent = "✕";
    dismiss.title = "Hide suggestions";

    dismiss.addEventListener(
        "click",
        () => wrap.remove()
    );

    wrap.appendChild(dismiss);

    content.appendChild(wrap);
}

async function autoTitleChat(chat, userText, aiReply) {

    try {

        const data =
            await apiRequest(
                `/chats/${encodeURIComponent(chat.id)}/auto-title`,
                {
                    method: "POST",
                    body: makeFormData({
                        message: userText || "",
                        reply: aiReply || ""
                    })
                }
            );

        if (data.chat && data.chat.title) {

            chat.title =
                data.chat.title;

            cacheChats();

            renderChatList();
        }

    } catch (error) {

        console.error(
            "Auto title error:",
            error
        );

        /* Fallback: truncated first message, as before. */
        try {

            const title =
                (userText || "")
                    .slice(0, 40)
                    .trim();

            if (!title) {
                return;
            }

            const data =
                await apiRequest(
                    `/chats/${encodeURIComponent(chat.id)}/rename`,
                    {
                        method: "PATCH",
                        body: makeFormData({
                            title
                        })
                    }
                );

            chat.title =
                data.chat.title;

            cacheChats();

            renderChatList();

        } catch (fallbackError) {

            console.error(
                "Auto title fallback error:",
                fallbackError
            );
        }
    }
}


/* =========================================================
   EDIT MESSAGE
   ========================================================= */

async function editMessage(
    messageIndex,
    newText
) {

    const chat =
        getCurrentChat();

    if (
        !chat ||
        !Array.isArray(chat.messages)
    ) {
        return;
    }

    const oldUserMessage =
        chat.messages[messageIndex];

    const oldAiMessage =
        chat.messages[messageIndex + 1];

    if (
        !oldUserMessage ||
        oldUserMessage.role !== "user"
    ) {
        return;
    }

    if (
        oldAiMessage &&
        oldAiMessage.role !== "assistant"
    ) {
        return;
    }

    sendBtn.disabled = true;

    const originalText =
        newText;

    editingMessageIndex = null;

    try {

        /* -----------------------------------------
           AI REQUEST
           ----------------------------------------- */

        const previousHistory =
            chat.messages
                .slice(
                    0,
                    messageIndex
                )
                .map(item => ({
                    role:
                        item.role,
                    content:
                        item.content
                }));

        const formData =
            new FormData();

        formData.append(
            "message",
            originalText
        );

        formData.append(
            "history",
            JSON.stringify(
                previousHistory
            )
        );

        /* Phase 3: persona + custom instructions. */
        appendAiPersonalization(formData);

        const loadingMessage =
            addLoadingMessage();

        const response =
            await apiRequest(
                "/chat",
                {
                    method: "POST",
                    body: formData
                }
            );

        loadingMessage.remove();

        const aiReply =
            response.reply ||
            "No response received.";


        /* -----------------------------------------
           DELETE OLD MESSAGES FROM D1
           ----------------------------------------- */

        if (!privateModeEnabled) {

            if (
                oldAiMessage &&
                oldAiMessage.id
            ) {

                await apiRequest(
                    `/chats/${encodeURIComponent(chat.id)}/messages/${encodeURIComponent(oldAiMessage.id)}`,
                    {
                        method: "DELETE"
                    }
                );
            }

            if (
                oldUserMessage.id
            ) {

                await apiRequest(
                    `/chats/${encodeURIComponent(chat.id)}/messages/${encodeURIComponent(oldUserMessage.id)}`,
                    {
                        method: "DELETE"
                    }
                );
            }
        }

        /* -----------------------------------------
   PRIVATE MODE
   ----------------------------------------- */

if (privateModeEnabled) {

    const newUserMessage = {
        id: null,
        chat_id: chat.id,
        role: "user",
        content: originalText
    };

    const newAiMessage = {
        id: null,
        chat_id: chat.id,
        role: "assistant",
        content: aiReply
    };

    chat.messages.splice(
        messageIndex,
        oldAiMessage ? 2 : 1,
        newUserMessage,
        newAiMessage
    );

    conversationHistory =
        chat.messages.map(
            item => ({
                role: item.role,
                content: item.content
            })
        );

    messageInput.value = "";

    messageInput.style.height =
        "auto";

    renderMessages(chat);

    renderChatList();

    scrollToBottom();

    return;
}

        /* -----------------------------------------
           SAVE NEW USER MESSAGE
           ----------------------------------------- */

        const savedUser =
            await saveMessageToCloud(
                chat.id,
                "user",
                originalText
            );

        const savedUserMessage =
            savedUser &&
            savedUser.message
                ? savedUser.message
                : null;


        /* -----------------------------------------
           SAVE NEW AI MESSAGE
           ----------------------------------------- */

        const savedAssistant =
            await saveMessageToCloud(
                chat.id,
                "assistant",
                aiReply
            );

        const savedAssistantMessage =
            savedAssistant &&
            savedAssistant.message
                ? savedAssistant.message
                : null;


        /* -----------------------------------------
           UPDATE LOCAL CHAT
           ----------------------------------------- */

        const newUserMessage = {
            id:
                savedUserMessage &&
                savedUserMessage.id
                    ? savedUserMessage.id
                    : null,

            chat_id:
                chat.id,

            role:
                "user",

            content:
                originalText
        };

        const newAiMessage = {
            id:
                savedAssistantMessage &&
                savedAssistantMessage.id
                    ? savedAssistantMessage.id
                    : null,

            chat_id:
                chat.id,

            role:
                "assistant",

            content:
                aiReply
        };

        chat.messages.splice(
            messageIndex,
            oldAiMessage ? 2 : 1,
            newUserMessage,
            newAiMessage
        );


        conversationHistory =
            chat.messages.map(
                item => ({
                    role:
                        item.role,
                    content:
                        item.content
                })
            );


        /* -----------------------------------------
           CLEAR INPUT
           ----------------------------------------- */

        messageInput.value =
            "";

        messageInput.style.height =
            "auto";


        cacheChats();

        renderMessages(
            chat
        );

        renderChatList();

        scrollToBottom();

    } catch (error) {

        console.error(
            "Edit message error:",
            error
        );

        alert(
            error.message ||
            "Message edit করা যায়নি।"
        );

    } finally {

        sendBtn.disabled =
            false;

        editingMessageIndex =
            null;

        messageInput.focus();
    }
}
/* =========================================================
   SEND CHAT
   ========================================================= */

if (chatForm) {

    chatForm.addEventListener(
        "submit",
        async event => {

            event.preventDefault();

            const message =
    messageInput.value.trim();

if (
    !message &&
    !selectedImage &&
    !selectedFile
) {
    return;
}

/* Phase 5.1: no provider / no model → block the send
   with a Bengali message that says what to do. */
const noModel = requireModelSelected();

if (noModel) {
    alert(noModel.message);

    if (noModel.openSettings) {
        openSettingsPanel();
    } else if (noModel.openChooserFor) {
        openModelChooser(noModel.openChooserFor);
    }

    return;
}

/* EDIT MODE */

if (
    editingMessageIndex !== null
) {

    if (selectedImage) {
        alert(
            "Edit করার সময় image upload করা যাবে না।"
        );
        return;
    }

    await editMessage(
        editingMessageIndex,
        message
    );

    return;
}

sendBtn.disabled =
    true;

            const imageToSend =
                selectedImage;

            let imageUrl =
                null;

            if (imageToSend) {

                imageUrl =
                    URL.createObjectURL(
                        imageToSend
                    );
            }


            /* -----------------------------------------
               CREATE CHAT IF NEEDED
               ----------------------------------------- */

            let chat =
                getCurrentChat();

            try {

                const isPrivateChat =
                    chat &&
                    String(chat.id).startsWith(
                        "private-"
                    );

                if (
                    privateModeEnabled &&
                    !isPrivateChat
                ) {
                    chat =
                        await createChat(
                            "Private Chat"
                        );
                } else if (
                    !privateModeEnabled &&
                    isPrivateChat
                ) {
                    chat =
                        await createChat(
                            "New Chat"
                        );
                } else if (!chat) {

                    chat =
                        await createChat(
                            "New Chat"
                        );
                }


                /* -----------------------------------------
                   USER MESSAGE
                   ----------------------------------------- */
                /* Phase 3: the title is generated by the
                   server AFTER the first AI reply
                   (autoTitleChat below), so new chats keep
                   the "New Chat" title until then. */

                const userText =
    message ||
    (
        selectedFile
            ? `📄 ${selectedFile.name}`
            : "Image uploaded"
    );

const aiMessage =
    message ||
    (
        selectedFile
            ? "Please analyze the attached file."
            : ""
    );

                const userMessageElement =
                    addMessage(
                        "user",
                        userText,
                        imageUrl,
                        true,
                        new Date().toISOString()
                    );

                chat.messages =
                    chat.messages || [];

                chat.messages.push({
                    role:
                        "user",
                    content:
                        userText,
                    imageUrl,
                    created_at:
                        new Date().toISOString()
                });

                conversationHistory.push({
                    role:
                        "user",
                    content:
                        userText
                });

                let savedUser = null;

if (!privateModeEnabled) {

    savedUser =
        await saveMessageToCloud(
            chat.id,
            "user",
            userText
        );
}

                if (
                    savedUser &&
                    savedUser.message &&
                    savedUser.message.id
                ) {
                    chat.messages[
                        chat.messages.length - 1
                    ].id =
                        savedUser.message.id;
                }

                /* Phase 6 — link the uploaded document to the
                   saved message so it can be downloaded later.
                   Private chats have no saved message, so
                   there is nothing to link there. */
                if (
                    !privateModeEnabled &&
                    savedUser &&
                    savedUser.message &&
                    savedUser.message.id &&
                    selectedFile &&
                    selectedFile.r2
                ) {

                    const linkedDocFile =
                        await linkChatFile(
                            chat.id,
                            savedUser.message.id,
                            selectedFile.r2
                        );

                    if (linkedDocFile) {

                        chat.messages[
                            chat.messages.length - 1
                        ].file = linkedDocFile;

                        appendFileDownloadLink(
                            userMessageElement,
                            linkedDocFile
                        );
                    }
                }

                cacheChats();

                renderChatList();


                messageInput.value =
                    "";

                messageInput.style.height =
                    "auto";

                const loadingMessage =
                    addLoadingMessage();


                /* -----------------------------------------
                   AI REQUEST
                   ----------------------------------------- */

                let response;
let aiMessageCreated = false;
let aiElement = null;
let requestHistory =
    conversationHistory.slice(
        0,
        -1
    );

if (selectedFile) {
    requestHistory.push({
        role: "user",
        content:
            `Attached file: ${selectedFile.name}\n\n` +
            selectedFile.text
    });
}

                setWorkingTitle();

                /* PHASE 4 — DEEP RESEARCH: a multi-search
                   report instead of a normal streamed reply. */
                if (
                    deepResearchEnabled &&
                    !imageToSend &&
                    !selectedFile
                ) {
                    const researchForm = makeFormData({
                        question: aiMessage,
                        model: currentModel
                    });

                    /* Phase 5.1: the report is written by
                       the selected custom provider. */
                    appendCustomProviderFields(researchForm);

                    appendAiPersonalization(researchForm);

                    const researchData = await apiRequest(
                        "/research",
                        {
                            method: "POST",
                            body: researchForm
                        }
                    );

                    if (!researchData || !researchData.success) {
                        throw new Error(
                            (researchData && researchData.error) ||
                            "Research failed."
                        );
                    }

                    loadingMessage.remove();

                    response = {
                        reply: researchData.report,
                    };
                } else if (imageToSend) {

                    const formData =
                        new FormData();

                    formData.append(
                        "message",
                        aiMessage
                    );

                    /* The image file itself. Without this the
                       server rejects the request (422: image
                       field required) and the user only sees
                       "[object Object]" — the file was never
                       sent before this fix. */
                    formData.append(
                        "image",
                        imageToSend,
                        imageToSend.name ||
                            "image.png"
                    );

                    formData.append(
                        "history",
                        JSON.stringify(
                            requestHistory
                        )
                    );

formData.append(
    "model",
    currentModel
);

formData.append(
    "creativity",
    String(currentCreativity)
);

formData.append(
    "length",
    currentAnswerLength
);

                    /* Phase 3: persona + custom instructions. */
                    appendAiPersonalization(formData);

                    /* Phase 6 — the chat id is only used for the
                       R2 key prefix (ms-gpt/<chat-id>/...). */
                    formData.append(
                        "chat_id",
                        String(chat.id)
                    );

                    response =
                        await apiRequest(
                            "/chat-image",
                            {
                                method: "POST",
                                body:
                                    formData
                            }
                        );

                    /* Phase 6 — link the stored image to the
                       saved user message so it can be downloaded
                       later. A storage warning is shown once and
                       never blocks the reply. */
                    if (
                        response &&
                        response.r2_warning
                    ) {
                        alert(response.r2_warning);
                    }

                    if (
                        response &&
                        response.file &&
                        !privateModeEnabled &&
                        savedUser &&
                        savedUser.message &&
                        savedUser.message.id
                    ) {

                        const linkedImageFile =
                            await linkChatFile(
                                chat.id,
                                savedUser.message.id,
                                response.file
                            );

                        if (linkedImageFile) {

                            chat.messages[
                                chat.messages.length - 1
                            ].file = linkedImageFile;

                            appendFileDownloadLink(
                                userMessageElement,
                                linkedImageFile
                            );
                        }
                    }

                } else {

                    const formData =
                        new FormData();

                    formData.append(
                        "message",
                         aiMessage
                     );

                    formData.append(
                        "history",
                        JSON.stringify(
                           requestHistory
                        )
                    );

                    formData.append(
                        "use_web_search",
                        String(webSearchEnabled)
                    );

                    formData.append(
                        "model",
                        currentModel
                    );

                    /* Phase 5: custom provider — the key
                       travels with this request only. */
                    appendCustomProviderFields(formData);

                    formData.append(
                        "creativity",
                        String(currentCreativity)
                    );

                    formData.append(
                        "length",
                        currentAnswerLength
                    );

                    /* Phase 3: persona + custom instructions. */
                    appendAiPersonalization(formData);

                    /* Stream the reply into a live AI message. */
                    loadingMessage.remove();

                    aiElement = addMessage(
                        "ai",
                        "",
                        null,
                        true,
                        new Date().toISOString()
                    );

                    const aiTextElement =
                        aiElement.querySelector(
                            ".message-text"
                        );

                    const aiAvatar =
                        aiElement.querySelector(
                            ".avatar"
                        );

                    if (aiAvatar) {
                        aiAvatar.classList.add(
                            "avatar-thinking"
                        );
                    }

                    if (aiTextElement) {
                        aiTextElement.classList.add(
                            "streaming"
                        );

                        aiTextElement.innerHTML = `
                            <span class="thinking-dots">
                                <span></span>
                                <span></span>
                                <span></span>
                            </span>
                        `;
                    }

                    streamController =
                        new AbortController();

                    showStopButton();

                    let streamedReply = "";
                    let streamAborted = false;

                    try {

                        streamedReply = await streamChat(
                            formData,
                            {
                                signal:
                                    streamController.signal,

                                onDelta: full => {
                                    if (aiTextElement) {
                                        aiTextElement.innerHTML =
                                            renderMarkdown(full) +
                                            '<span class="stream-cursor"></span>';

                                        if (autoScrollEnabled) {
                                            scrollToBottom();
                                        }
                                    }
                                },
                            }
                        );

                    } catch (streamError) {

                        if (
                            streamError &&
                            streamError.name === "AbortError"
                        ) {
                            streamAborted = true;
                        } else if (
                            streamError &&
                            streamError.partial
                        ) {
                            streamedReply =
                                streamError.partial;
                        } else {
                            aiElement.remove();
                            throw streamError;
                        }

                    } finally {

                        streamController = null;

                        hideStopButton();

                        if (aiAvatar) {
                            aiAvatar.classList.remove(
                                "avatar-thinking"
                            );
                        }

                        if (aiTextElement) {
                            aiTextElement.classList.remove(
                                "streaming"
                            );

                            aiTextElement.innerHTML =
                                renderMarkdown(
                                    streamedReply
                                );
                        }
                    }

                    if (!streamedReply && !streamAborted) {
                        aiElement.remove();
                        throw new Error(
                            "No response received."
                        );
                    }

                    aiMessageCreated = true;

                    response = {
                        reply: streamedReply,
                    };
                }


                loadingMessage.remove();


                /* -----------------------------------------
                   AI RESPONSE
                   ----------------------------------------- */

                const aiReply =
                    response.reply ||
                    "No response received.";

                if (!aiMessageCreated) {
                    aiElement = addMessage(
                        "ai",
                        aiReply,
                        null,
                        true,
                        new Date().toISOString()
                    );
                }

                showAINotification();

                chat.messages.push({
                    role:
                        "assistant",
                    content:
                        aiReply,
                    created_at:
                        new Date().toISOString()
                });

                conversationHistory.push({
                    role:
                        "assistant",
                    content:
                        aiReply
                });



                let savedAssistant = null;

                if (!privateModeEnabled) {
                    savedAssistant =
                        await saveMessageToCloud(
                            chat.id,
                            "assistant",
                            aiReply
                        );
                }

                if (
                    savedAssistant &&
                    savedAssistant.message &&
                    savedAssistant.message.id
                ) {
                    chat.messages[
                        chat.messages.length - 1
                    ].id =
                        savedAssistant.message.id;
                }

                /* -----------------------------------------
                   PHASE 3 — AUTO TITLE + FOLLOW-UPS
                   ----------------------------------------- */

                if (
                    !privateModeEnabled &&
                    chat.title === "New Chat"
                ) {
                    autoTitleChat(
                        chat,
                        userText,
                        aiReply
                    );
                }

                attachFollowUps(
                    aiElement,
                    userText,
                    aiReply
                );

                /* PHASE 4 — auto-read the reply aloud
                   when the Voice Replies toggle is on. */
                maybeAutoRead(aiReply);

                /* Phase 5 — Live Voice Chat: read aloud in
                   voice mode (when the toggle above did
                   not) and resume listening. */
                maybeVoiceChatRead(aiReply);

                cacheChats();

                renderChatList();

            } catch (error) {

                console.error(
                    error
                );

                const existingTyping =
                    document.querySelector(
                        ".typing"
                    );

                if (
                    existingTyping &&
                    existingTyping.closest(
                        ".message"
                    )
                ) {

                    existingTyping
                        .closest(
                            ".message"
                        )
                        .remove();
                }

                let errorText =
                    "Connection error. Please check the server.";

                if (
                    error &&
                    error.message
                ) {
                    errorText =
                        error.message;
                }

                addMessage(
                    "ai",
                    errorText
                );

            } finally {

                resetTitle();

                sendBtn.disabled =
                    false;

                selectedImage =
                    null;

                selectedFile = null;

                fileInput.value = "";

                imageInput.value =
                    "";

                previewImage.src =
                    "";

                imagePreview.classList.remove(
                    "active"
                );

                messageInput.focus();
            }
        }
    );
}


/* =========================================================
   NEW CHAT
   ========================================================= */

if (newChatBtn) {

    newChatBtn.addEventListener(
        "click",
        async () => {

            try {

                /* Phase 4.2: lazy creation — no server
                   chat yet, only clear the view. */
                startNewChat();

                if (searchInput) {
                    searchInput.value =
                        "";
                }

                messageInput.value =
                    "";

                messageInput.style.height =
                    "auto";

                selectedImage =
                    null;

                imageInput.value =
                    "";

                previewImage.src =
                    "";

                imagePreview.classList.remove(
                    "active"
                );

                messageInput.focus();

            } catch (error) {

                console.error(
                    error
                );

                alert(
                    "New chat তৈরি করা যায়নি।"
                );
            }
        }
    );
}


/* =========================================================
   MOBILE SIDEBAR — V2.2 POLISH
   ========================================================= */

let mobileOverlay = null;

function ensureMobileOverlay() {

    if (mobileOverlay) {
        return mobileOverlay;
    }

    mobileOverlay =
        document.getElementById(
            "personal-ai-mobile-overlay"
        );

    if (!mobileOverlay) {

        mobileOverlay =
            document.createElement("div");

        mobileOverlay.id =
            "personal-ai-mobile-overlay";

        mobileOverlay.className =
            "personal-ai-mobile-overlay";

        document.body.appendChild(
            mobileOverlay
        );

        mobileOverlay.addEventListener(
            "click",
            closeMobileSidebar
        );
    }

    return mobileOverlay;
}

function syncMobileSidebarState() {

    if (!sidebar) {
        return;
    }

    const isMobile =
        window.innerWidth <= 700;

    const isOpen =
        isMobile &&
        sidebar.classList.contains("open");

    const overlay =
        ensureMobileOverlay();

    overlay.classList.toggle(
        "active",
        isOpen
    );

    document.body.classList.toggle(
        "personal-ai-sidebar-open",
        isOpen
    );

    if (!isMobile) {

        sidebar.classList.remove("open");
        overlay.classList.remove("active");

        document.body.classList.remove(
            "personal-ai-sidebar-open"
        );
    }
}

function openMobileSidebar() {

    if (
        !sidebar ||
        window.innerWidth > 700
    ) {
        return;
    }

    ensureMobileOverlay();

    sidebar.classList.add("open");

    syncMobileSidebarState();
}

function closeMobileSidebar() {

    if (!sidebar) {
        return;
    }

    sidebar.classList.remove("open");

    if (mobileOverlay) {
        mobileOverlay.classList.remove(
            "active"
        );
    }

    document.body.classList.remove(
        "personal-ai-sidebar-open"
    );
}

if (mobileMenu) {

    mobileMenu.addEventListener(
        "click",
        () => {

            if (!sidebar) {
                return;
            }

            if (
                sidebar.classList.contains("open")
            ) {
                closeMobileSidebar();
            } else {
                openMobileSidebar();
            }
        }
    );
}

window.addEventListener(
    "resize",
    syncMobileSidebarState
);

document.addEventListener(
    "keydown",
    event => {

        if (
            event.key === "Escape" &&
            window.innerWidth <= 700 &&
            sidebar &&
            sidebar.classList.contains("open")
        ) {
            closeMobileSidebar();
        }
    }
);


/* =========================================================
   CLOSE MOBILE SIDEBAR
   ========================================================= */

if (messages) {

    messages.addEventListener(
        "click",
        () => {

            if (
                window.innerWidth <= 700
            ) {
                closeMobileSidebar();
            }
        }
    );
}


/* =========================================================
   ENTER TO SEND
   ========================================================= */

if (messageInput) {

    messageInput.addEventListener(
        "keydown",
        event => {

            if (
                event.key === "Enter" &&
                !event.shiftKey &&
                enterToSendEnabled
            ) {
            
                event.preventDefault();

                chatForm.requestSubmit();
            }
        }
    );
}


/* =========================================================
   AUTO RESIZE
   ========================================================= */

if (messageInput) {

    messageInput.addEventListener(
        "input",
        () => {

            messageInput.style.height =
                "auto";

            messageInput.style.height =
                Math.min(
                    messageInput.scrollHeight,
                    150
                ) + "px";
        }
    );
}


/* =========================================================
   SCROLL
   ========================================================= */
async function requestNotificationPermission() {

    if (!("Notification" in window)) {
        return false;
    }

    if (Notification.permission === "granted") {
        return true;
    }

    if (Notification.permission === "denied") {
        return false;
    }

    const permission =
        await Notification.requestPermission();

    return permission === "granted";
}


function showAINotification() {

    if (
        !notificationsEnabled ||
        !("Notification" in window) ||
        Notification.permission !== "granted"
    ) {
        return;
    }

    new Notification(
        "Personal AI",
        {
            body:
                "Your AI reply is ready."
        }
    );
}

function scrollToBottom() {

    if (!autoScrollEnabled) {
        return;
    }

    setTimeout(
        () => {

            if (!messages) {
                return;
            }

            messages.scrollTo({
                top:
                    messages.scrollHeight,
                behavior:
                    "smooth"
            });

        },
        50
    );
}


/* =========================================================
   CHECK EXISTING SESSION
   ========================================================= */

async function checkSession() {

    try {

        const data =
            await apiRequest(
                "/check-session"
            );

        if (
            data &&
            data.logged_in
        ) {

            showApp();

            return true;
        }

        showLogin();

        return false;

    } catch (error) {

        console.error(
            "Session check failed:",
            error
        );

        showLogin();

        return false;
    }
}


/* =========================================================
   INITIALIZE APP
   ========================================================= */

async function initializeApp() {

    setupChatTools();

    if (app) {
        app.style.display =
            "none";
    }

    if (loginScreen) {
        loginScreen.style.display =
            "flex";
    }

    const loggedIn =
        await checkSession();

    if (!loggedIn) {
        return;
    }

    await loadFolders();
    await loadCloudChats();
}


/* =========================================================
   START
   ========================================================= */

initializeApp();



/* =========================================================
   PHASE 4 — COMMAND PALETTE, ARTIFACTS, CANVAS,
   DEEP RESEARCH, IMAGE GENERATION, VOICE, PDF EXPORT
   ========================================================= */

/* ---------- Phase 4 state ---------- */

let deepResearchEnabled =
    localStorage.getItem(
        "personalAI_deepResearch"
    ) === "true";

let autoReadEnabled =
    localStorage.getItem(
        "personalAI_autoRead"
    ) === "true";


/* ---------- Voice: speak + auto-read (Phase 4) ---------- */

function p4CleanSpokenText(text) {
    let clean = String(text || "");

    clean = clean.replace(
        /```[\s\S]*?```/g,
        " "
    );

    clean = clean.replace(
        /\[([^\]]+)\]\([^)]+\)/g,
        "$1"
    );

    clean = clean.replace(
        /[*#_`>|]/g,
        " "
    );

    clean = clean.replace(
        /\s+/g,
        " "
    ).trim();

    return clean.slice(0, 2000);
}

function p4SpeakText(text, lang, onEnd) {
    if (!("speechSynthesis" in window)) {
        return false;
    }

    try {
        speechSynthesis.cancel();

        const utterance =
            new SpeechSynthesisUtterance(text);

        /* Phase 5: Live Voice Chat reads in the voice
           language (bn-BD or en-US); everything else
           keeps the old bn-BD default. */
        utterance.lang = lang || "bn-BD";
        utterance.rate = 1;
        utterance.pitch = 1;

        if (onEnd) {
            utterance.onend = onEnd;
        }

        speechSynthesis.speak(utterance);

        return true;
    } catch (error) {
        return false;
    }
}

function maybeAutoRead(text) {
    if (!autoReadEnabled) {
        return;
    }

    const clean = p4CleanSpokenText(text);

    if (!clean) {
        return;
    }

    /* Phase 5: Live Voice Chat is on — read in the voice
       language and resume listening when the reply
       finishes being read. */
    if (voiceChatActive) {
        p4SpeakText(
            clean,
            voiceChatLang,
            () => {
                voiceChatResumeListening();
            }
        );

        return;
    }

    p4SpeakText(clean);
}


/* ---------- Live Voice Chat (Phase 5) ----------
   FREE only: the browser's built-in Web Speech API
   (SpeechRecognition) for speech-to-text + the Phase 4
   speechSynthesis for text-to-speech. No paid realtime API,
   no new keys, no server cost.
   Flow: tap the big mic → listen → the final transcript
   auto-sends as a NORMAL chat message (same /chat path,
   current model, saved in history) → the AI reply is read
   aloud while voice mode is on → listening resumes, until
   Stop. Needs Chrome + mic permission + internet
   (recognition itself runs through Google's servers). */

const voiceChatPanel =
    document.getElementById("voiceChatPanel");
const voiceChatMic =
    document.getElementById("voiceChatMic");
const voiceChatStopBtn =
    document.getElementById("voiceChatStop");
const voiceChatCloseBtn =
    document.getElementById("voiceChatClose");
const voiceChatStatus =
    document.getElementById("voiceChatStatus");
const voiceChatInterim =
    document.getElementById("voiceChatInterim");
const voiceChatFinal =
    document.getElementById("voiceChatFinal");
const voiceChatError =
    document.getElementById("voiceChatError");
const voiceChatLangSelect =
    document.getElementById("voiceChatLang");

let voiceChatRecognition = null;
let voiceChatListening = false;
let voiceChatActive = false;
let voiceChatPaused = false;
let voiceChatStoppingForSend = false;

let voiceChatLang =
    localStorage.getItem("personalAI_voiceLang") ||
    "bn-BD";

if (
    voiceChatLang !== "bn-BD" &&
    voiceChatLang !== "en-US"
) {
    voiceChatLang = "bn-BD";
}

if (voiceChatLangSelect) {
    voiceChatLangSelect.value = voiceChatLang;
}

function voiceChatSupported() {
    return (
        "SpeechRecognition" in window ||
        "webkitSpeechRecognition" in window
    );
}

function voiceChatSetStatus(text) {
    if (voiceChatStatus) {
        voiceChatStatus.textContent = text;
    }
}

function voiceChatShowError(text) {
    if (!voiceChatError) {
        return;
    }

    if (text) {
        voiceChatError.textContent = text;
        voiceChatError.hidden = false;
    } else {
        voiceChatError.textContent = "";
        voiceChatError.hidden = true;
    }
}

function voiceChatErrorText(code) {
    if (
        code === "not-allowed" ||
        code === "service-not-allowed"
    ) {
        return (
            "মাইকের অনুমতি দেওয়া হয়নি — ব্রাউজারের "
            + "ঠিকানা বারের মাইক আইকনে চাপ দিয়ে অনুমতি "
            + "দাও, তারপর আবার চেষ্টা করো।"
        );
    }

    if (code === "no-speech") {
        return "কোনো কথা শোনা যায়নি — আবার বলো।";
    }

    if (code === "audio-capture") {
        return (
            "মাইক পাওয়া যায়নি — ডিভাইসে মাইক লাগানো "
            + "আছে কি না দেখো।"
        );
    }

    if (code === "network") {
        return (
            "ভয়েস চেনার জন্য ইন্টারনেট লাগে — সংযোগ "
            + "দেখে আবার চেষ্টা করো।"
        );
    }

    return "ভয়েস শোনা যায়নি — আবার চেষ্টা করো।";
}

function voiceChatMakeRecognition() {
    const SpeechRecognition =
        window.SpeechRecognition ||
        window.webkitSpeechRecognition;

    const recognition = new SpeechRecognition();

    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.lang = voiceChatLang;

    recognition.onstart = () => {
        voiceChatListening = true;
        voiceChatShowError("");

        if (voiceChatMic) {
            voiceChatMic.classList.add("listening");
            voiceChatMic.title = "Stop listening";
        }

        voiceChatSetStatus("শুনছি… বলো");
    };

    recognition.onresult = event => {
        let interim = "";
        let finalText = "";

        for (
            let i = event.resultIndex;
            i < event.results.length;
            i++
        ) {
            const result = event.results[i];

            if (result.isFinal) {
                finalText += result[0].transcript;
            } else {
                interim += result[0].transcript;
            }
        }

        if (voiceChatInterim) {
            voiceChatInterim.textContent = interim;
        }

        if (finalText.trim()) {
            if (voiceChatFinal) {
                voiceChatFinal.textContent =
                    finalText.trim();
            }

            if (voiceChatInterim) {
                voiceChatInterim.textContent = "";
            }

            voiceChatSendTranscript(finalText.trim());
        }
    };

    recognition.onerror = event => {
        /* "aborted" fires when we stop() on purpose. */
        if (event.error === "aborted") {
            return;
        }

        voiceChatShowError(
            voiceChatErrorText(event.error)
        );

        if (event.error === "no-speech") {
            voiceChatSetStatus(
                "কিছু শোনা যায়নি — আবার বলো"
            );
            return;
        }

        voiceChatSetStatus(
            "শুরু করতে মাইকে চাপ দাও"
        );
    };

    recognition.onend = () => {
        voiceChatListening = false;

        if (voiceChatMic) {
            voiceChatMic.classList.remove("listening");
            voiceChatMic.title = "Start listening";
        }

        /* Stopped on purpose to send the transcript: the
           reply hook resumes listening after the AI
           answers. A natural end (e.g. a silence timeout)
           while voice mode is on restarts listening. */
        if (voiceChatStoppingForSend) {
            return;
        }

        if (voiceChatActive && !voiceChatPaused) {
            voiceChatStartListening();
        }
    };

    return recognition;
}

function voiceChatStartListening() {
    if (!voiceChatSupported()) {
        voiceChatShowError(
            "এই ব্রাউজারে ভয়েস চেনা যায় না — "
            + "Chrome ব্যবহার করো।"
        );
        return;
    }

    voiceChatStoppingForSend = false;
    voiceChatPaused = false;

    if (voiceChatListening && voiceChatRecognition) {
        return;
    }

    if (!voiceChatRecognition) {
        voiceChatRecognition =
            voiceChatMakeRecognition();
    }

    voiceChatRecognition.lang = voiceChatLang;

    try {
        voiceChatRecognition.start();
    } catch (error) {
        /* start() throws if it is already started. */
    }
}

function voiceChatStopListening() {
    voiceChatPaused = true;

    if (voiceChatRecognition) {
        try {
            voiceChatRecognition.stop();
        } catch (error) {
            /* Already stopped. */
        }
    }
}

function voiceChatStopAll() {
    voiceChatActive = false;
    voiceChatPaused = false;
    voiceChatStoppingForSend = false;

    voiceChatStopListening();

    if ("speechSynthesis" in window) {
        try {
            speechSynthesis.cancel();
        } catch (error) {
            /* No speech to cancel. */
        }
    }
}

function voiceChatResumeListening() {
    if (!voiceChatActive) {
        return;
    }

    voiceChatStartListening();
}

function voiceChatSendTranscript(text) {
    if (!text) {
        return;
    }

    /* Stop listening for this turn; the reply hook starts
       it again after the AI answers. */
    voiceChatStoppingForSend = true;

    if (voiceChatRecognition) {
        try {
            voiceChatRecognition.stop();
        } catch (error) {
            /* Already stopped. */
        }
    }

    voiceChatSetStatus("পাঠানো হচ্ছে…");

    /* Edit mode, or a reply already generating: do not
       auto-send, just drop the text into the composer. */
    const busy =
        editingMessageIndex !== null ||
        (stopBtn && stopBtn.style.display !== "none");

    if (!messageInput || !chatForm) {
        voiceChatStoppingForSend = false;
        return;
    }

    messageInput.value = text;

    messageInput.dispatchEvent(new Event("input"));

    if (busy) {
        voiceChatStoppingForSend = false;

        voiceChatSetStatus(
            "লেখা বসানো হয়েছে — Send চাপ দাও"
        );

        return;
    }

    /* The normal submit flow: creates the chat if needed,
       streams the reply, saves it, then maybeAutoRead /
       maybeVoiceChatRead reads it aloud. */
    chatForm.requestSubmit();
}

/* Read the reply aloud in voice mode when the Voice
   Replies toggle is OFF (when it is ON, maybeAutoRead
   already read it). Then resume listening. */
function maybeVoiceChatRead(text) {
    if (!voiceChatActive || autoReadEnabled) {
        return;
    }

    voiceChatStoppingForSend = false;

    const clean = p4CleanSpokenText(text);

    if (!clean) {
        voiceChatResumeListening();
        return;
    }

    const spoken = p4SpeakText(
        clean,
        voiceChatLang,
        () => {
            voiceChatResumeListening();
        }
    );

    if (!spoken) {
        voiceChatResumeListening();
    }
}

function openVoiceChatPanel() {
    if (!voiceChatPanel) {
        return;
    }

    voiceChatPanel.hidden = false;

    if (!voiceChatSupported()) {
        voiceChatShowError(
            "এই ব্রাউজারে ভয়েস চেনা যায় না — Chrome "
            + "ব্যবহার করো (Firefox/Safari-তে ভয়েস চেনা "
            + "চলে না)।"
        );

        if (voiceChatMic) {
            voiceChatMic.disabled = true;
        }

        return;
    }

    voiceChatShowError("");
}

function closeVoiceChatPanel() {
    voiceChatStopAll();

    if (voiceChatPanel) {
        voiceChatPanel.hidden = true;
    }
}

if (voiceChatMic) {
    voiceChatMic.addEventListener("click", () => {
        if (!voiceChatSupported()) {
            voiceChatShowError(
                "এই ব্রাউজারে ভয়েস চেনা যায় না — "
                + "Chrome ব্যবহার করো।"
            );
            return;
        }

        if (voiceChatListening) {
            voiceChatStopListening();

            voiceChatSetStatus(
                "থেমে গেছে — আবার শুনতে মাইকে চাপ দাও"
            );

            return;
        }

        voiceChatActive = true;
        voiceChatStartListening();
    });
}

if (voiceChatStopBtn) {
    voiceChatStopBtn.addEventListener(
        "click",
        () => {
            voiceChatStopAll();

            voiceChatSetStatus(
                "থেমে গেছে — আবার শুনতে মাইকে চাপ দাও"
            );
        }
    );
}

if (voiceChatCloseBtn) {
    voiceChatCloseBtn.addEventListener(
        "click",
        closeVoiceChatPanel
    );
}

if (voiceChatPanel) {
    voiceChatPanel.addEventListener(
        "click",
        event => {
            if (event.target === voiceChatPanel) {
                closeVoiceChatPanel();
            }
        }
    );
}

if (voiceChatLangSelect) {
    voiceChatLangSelect.addEventListener(
        "change",
        () => {
            voiceChatLang = voiceChatLangSelect.value;

            localStorage.setItem(
                "personalAI_voiceLang",
                voiceChatLang
            );

            /* Applies from the next listening start. */
            if (voiceChatRecognition) {
                voiceChatRecognition.lang = voiceChatLang;
            }
        }
    );
}


/* ---------- Print / PDF export (Phase 4) ---------- */

function p4PrintDocument(title, blocks) {
    const area =
        document.getElementById("printArea");

    if (!area) {
        return;
    }

    let html =
        "<h1>" +
        escapeHtml(title) +
        "</h1>";

    html +=
        '<div class="print-meta">MS GPT • ' +
        escapeHtml(
            new Date().toLocaleString()
        ) +
        "</div>";

    blocks.forEach(block => {
        if (block.heading) {
            html +=
                "<h2>" +
                escapeHtml(block.heading) +
                "</h2>";
        }

        html +=
            "<p>" +
            escapeHtml(block.text || "") +
            "</p>";
    });

    area.innerHTML = html;

    window.print();
}

function p4PrintCurrentChat() {
    if (!conversationHistory.length) {
        alert("এই chat-এ কোনো message নেই।");
        return;
    }

    const chat = getCurrentChat();

    const blocks =
        conversationHistory.map(message => ({
            heading:
                message.role === "user"
                    ? "You"
                    : "MS GPT",
            text: message.content || "",
        }));

    p4PrintDocument(
        (chat && chat.title) || "MS GPT Chat",
        blocks
    );
}

function p4PrintCanvas() {
    const titleEl =
        document.getElementById("canvasTitle");

    const editor =
        document.getElementById("canvasEditor");

    const title =
        (titleEl && titleEl.value || "").trim() ||
        "Untitled";

    const content =
        editor ? editor.value || "" : "";

    p4PrintDocument(title, [
        { heading: "", text: content },
    ]);
}


/* ---------- Deep Research toggle (Phase 4) ---------- */

function updateDeepResearchButton() {
    const btn =
        document.getElementById("deepResearchBtn");

    if (!btn) {
        return;
    }

    btn.classList.toggle(
        "active",
        deepResearchEnabled
    );

    btn.setAttribute(
        "aria-pressed",
        String(deepResearchEnabled)
    );

    btn.title =
        deepResearchEnabled
            ? "Deep Research: ON — click to turn OFF"
            : "Deep Research: OFF — click to turn ON";
}

function toggleDeepResearch() {
    deepResearchEnabled =
        !deepResearchEnabled;

    localStorage.setItem(
        "personalAI_deepResearch",
        String(deepResearchEnabled)
    );

    updateDeepResearchButton();
}

function p4ClosePlusMenu() {
    const menu =
        document.getElementById("plusMenu");

    const btn =
        document.getElementById("plusMenuBtn");

    if (menu) {
        menu.hidden = true;
    }

    if (btn) {
        btn.setAttribute(
            "aria-expanded",
            "false"
        );
    }
}


/* ---------- Command palette — Ctrl+K (Phase 4) ---------- */

const p4PaletteEl =
    document.getElementById("commandPalette");

const p4PaletteInput =
    document.getElementById("commandPaletteInput");

const p4PaletteList =
    document.getElementById("commandPaletteList");

let p4PaletteItems = [];
let p4PaletteSelected = 0;
let p4PaletteOpen = false;

function p4PaletteActions() {
    const actions = [
        {
            icon: "＋",
            label: "New Chat",
            hint: "Chat",
            run: () => { startNewChat(); },
        },
        {
            icon: "▦",
            label: "New Canvas",
            hint: "Document",
            run: () => { openCanvas(); },
        },
        {
            icon: "🔍",
            label: deepResearchEnabled
                ? "Deep Research: On — turn off"
                : "Deep Research: Off — turn on",
            hint: "Toggle",
            run: () => { toggleDeepResearch(); },
        },
        {
            icon: "🖼",
            label: "Generate Image",
            hint: "Sana",
            run: () => { openImageGenDialog(); },
        },
        {
            icon: "🌐",
            label: "Toggle Web Search",
            hint: webSearchEnabled ? "On" : "Off",
            run: () => {
                const btn =
                    document.getElementById(
                        "webSearchBtn"
                    );

                if (btn) {
                    btn.click();
                }
            },
        },
        {
            icon: "🔒",
            label: "Toggle Private Mode",
            hint: privateModeEnabled ? "On" : "Off",
            run: () => {
                const btn =
                    document.getElementById(
                        "privateModeBtn"
                    );

                if (btn) {
                    btn.click();
                }
            },
        },
        {
            icon: "⚙",
            label: "Open Settings",
            hint: "",
            run: () => { openSettingsPanel(); },
        },
        {
            icon: "⎙",
            label: "Export Chat as PDF",
            hint: "Print",
            run: () => { p4PrintCurrentChat(); },
        },
    ];

    /* Phase 5.1: no built-in models any more — the
       palette offers the custom providers (open the
       model chooser) and the models already known
       for them. */
    loadCustomProviders().forEach(provider => {
        actions.push({
            icon: "◆",
            label: "Model: " + provider.name + " — মডেল বাছো",
            hint: "Provider",
            run: () => { openModelChooser(provider.id); },
        });

        knownModelsForProvider(provider.id).forEach(
            modelId => {
                actions.push({
                    icon: "◆",
                    label: "Model: " + modelId,
                    hint: provider.name,
                    run: () => {
                        setModel(
                            customModelValue(
                                provider.id,
                                modelId
                            )
                        );
                        populateModelPicker();
                    },
                });
            }
        );
    });

    return actions;
}

function p4RenderPalette() {
    const query =
        (p4PaletteInput.value || "")
            .trim()
            .toLowerCase();

    const items = [];

    const matchingChats =
        (chats || []).filter(chat =>
            (chat.title || "")
                .toLowerCase()
                .includes(query)
        );

    matchingChats
        .slice(0, query ? 8 : 5)
        .forEach(chat => {
            items.push({
                icon: "💬",
                label: chat.title || "New Chat",
                hint: "Chat",
                run: () => { openChat(chat); },
            });
        });

    p4PaletteActions()
        .filter(action =>
            !query ||
            action.label
                .toLowerCase()
                .includes(query)
        )
        .forEach(action => items.push(action));

    p4PaletteItems = items;
    p4PaletteSelected = 0;

    p4PaletteList.innerHTML = "";

    if (!items.length) {
        p4PaletteList.innerHTML =
            '<div class="command-palette-empty">' +
            "Nothing found.</div>";

        return;
    }

    items.forEach((item, index) => {
        const btn =
            document.createElement("button");

        btn.type = "button";

        btn.className =
            "command-palette-item" +
            (index === 0 ? " selected" : "");

        btn.innerHTML =
            '<span class="command-palette-item-icon">' +
            escapeHtml(item.icon) +
            "</span><span>" +
            escapeHtml(item.label) +
            "</span>" +
            (item.hint
                ? '<span class="command-palette-item-hint">' +
                  escapeHtml(item.hint) +
                  "</span>"
                : "");

        btn.addEventListener(
            "click",
            () => {
                p4ClosePalette();
                item.run();
            }
        );

        p4PaletteList.appendChild(btn);
    });
}

function p4MarkPaletteSelected() {
    const rows =
        p4PaletteList.querySelectorAll(
            ".command-palette-item"
        );

    rows.forEach((row, index) => {
        row.classList.toggle(
            "selected",
            index === p4PaletteSelected
        );
    });
}

function p4OpenPalette() {
    if (!p4PaletteEl) {
        return;
    }

    p4PaletteOpen = true;
    p4PaletteEl.hidden = false;
    p4PaletteInput.value = "";
    p4RenderPalette();
    p4PaletteInput.focus();
}

function p4ClosePalette() {
    if (!p4PaletteEl) {
        return;
    }

    p4PaletteOpen = false;
    p4PaletteEl.hidden = true;
}


/* ---------- Artifact panel (Phase 4) ---------- */

let p4Artifacts = [];
let p4ActiveArtifact = -1;

function p4OpenArtifact(lang, code) {
    const panel =
        document.getElementById("artifactPanel");

    if (!panel) {
        return;
    }

    p4Artifacts.push({
        lang: (lang || "code").trim() || "code",
        code: code || "",
        title:
            ((lang || "code").trim() || "code") +
            " · " +
            (p4Artifacts.length + 1),
    });

    p4ShowArtifact(p4Artifacts.length - 1);
    panel.hidden = false;
}

function p4ShowArtifact(index) {
    const artifact = p4Artifacts[index];

    if (!artifact) {
        return;
    }

    p4ActiveArtifact = index;

    const tabsEl =
        document.getElementById("artifactTabs");

    const codeEl =
        document.getElementById("artifactCode");

    const codeTextEl =
        document.getElementById("artifactCodeText");

    const previewEl =
        document.getElementById("artifactPreview");

    const previewBtn =
        document.getElementById(
            "artifactPreviewToggle"
        );

    const langEl =
        document.getElementById("artifactLang");

    tabsEl.innerHTML = "";

    p4Artifacts.forEach((item, i) => {
        const tab =
            document.createElement("button");

        tab.type = "button";

        tab.className =
            "artifact-tab" +
            (i === index ? " active" : "");

        tab.textContent = item.title;

        tab.addEventListener(
            "click",
            () => p4ShowArtifact(i)
        );

        tabsEl.appendChild(tab);
    });

    const isHtml =
        artifact.lang === "html" ||
        artifact.lang === "htm";

    if (previewBtn) {
        previewBtn.hidden = !isHtml;
        previewBtn.textContent = "Preview";
    }

    if (previewEl) {
        previewEl.hidden = true;
    }

    if (codeEl) {
        codeEl.hidden = false;
    }

    if (codeTextEl) {
        codeTextEl.textContent = artifact.code;
    }

    if (langEl) {
        langEl.textContent = artifact.lang;
    }
}

function p4CloseArtifact() {
    const panel =
        document.getElementById("artifactPanel");

    if (panel) {
        panel.hidden = true;
    }
}


/* ---------- Canvas (Phase 4) ---------- */

let p4CanvasChatId = null;

function p4CanvasKey(chatId) {
    return "personalAI_canvas_" + (chatId || "global");
}

async function openCanvas() {
    const panel =
        document.getElementById("canvasPanel");

    if (!panel) {
        return;
    }

    const chat = getCurrentChat();

    p4CanvasChatId =
        chat && chat.id ? chat.id : "global";

    const titleEl =
        document.getElementById("canvasTitle");

    const editor =
        document.getElementById("canvasEditor");

    const statusEl =
        document.getElementById("canvasStatus");

    let loaded = null;

    if (chat && chat.id && !privateModeEnabled) {
        try {
            const data = await apiRequest(
                "/canvas/" +
                    encodeURIComponent(chat.id)
            );

            if (data && data.success && data.doc) {
                loaded = data.doc;
            }
        } catch (error) {
            /* Fall through to the local copy. */
        }
    }

    if (!loaded) {
        try {
            const raw = localStorage.getItem(
                p4CanvasKey(p4CanvasChatId)
            );

            if (raw) {
                loaded = JSON.parse(raw);
            }
        } catch (error) {
            loaded = null;
        }
    }

    if (loaded) {
        titleEl.value = loaded.title || "";
        editor.value = loaded.content || "";

        if (statusEl) {
            statusEl.textContent = "Loaded ✓";
        }
    } else if (statusEl) {
        statusEl.textContent = "";
    }

    panel.hidden = false;
    editor.focus();
}

function closeCanvas() {
    saveCanvas(false);

    const panel =
        document.getElementById("canvasPanel");

    if (panel) {
        panel.hidden = true;
    }
}

async function saveCanvas(showStatus) {
    const titleEl =
        document.getElementById("canvasTitle");

    const editor =
        document.getElementById("canvasEditor");

    const statusEl =
        document.getElementById("canvasStatus");

    const title =
        (titleEl && titleEl.value || "").trim() ||
        "Untitled";

    const content =
        editor ? editor.value || "" : "";

    try {
        localStorage.setItem(
            p4CanvasKey(p4CanvasChatId),
            JSON.stringify({
                title,
                content,
                updated_at:
                    new Date().toISOString(),
            })
        );
    } catch (error) {
        /* Storage full or unavailable — server copy
           below is the backup. */
    }

    if (
        p4CanvasChatId &&
        p4CanvasChatId !== "global" &&
        !privateModeEnabled
    ) {
        try {
            await apiRequest(
                "/canvas/" +
                    encodeURIComponent(p4CanvasChatId),
                {
                    method: "POST",
                    body: makeFormData({
                        title,
                        content,
                    }),
                }
            );
        } catch (error) {
            /* Local copy already saved. */
        }
    }

    if (showStatus !== false && statusEl) {
        statusEl.textContent =
            "Saved ✓ " +
            new Date().toLocaleTimeString();
    }
}

async function canvasAiWrite(improve) {
    const promptEl =
        document.getElementById("canvasAiPrompt");

    const editor =
        document.getElementById("canvasEditor");

    const statusEl =
        document.getElementById("canvasStatus");

    const instruction =
        (promptEl && promptEl.value || "").trim();

    const current =
        editor ? editor.value || "" : "";

    let message = "";

    if (improve) {
        if (!current.trim()) {
            if (statusEl) {
                statusEl.textContent =
                    "Nothing to improve yet — " +
                    "write something first.";
            }

            return;
        }

        message =
            "Improve and expand the following document. " +
            "Keep its meaning, fix structure and clarity, " +
            "keep the same language:\n\n" +
            current.slice(0, 12000);
    } else {
        if (!instruction) {
            if (statusEl) {
                statusEl.textContent =
                    "What should the AI write? " +
                    "Type an instruction above.";
            }

            return;
        }

        message =
            "Write a long, well-structured document about: " +
            instruction +
            ". Use headings and sections, write in the " +
            "same language as the instruction.";
    }

    /* Phase 5.1: no provider / no model → do not call
       /chat (it would only return the no-provider
       message as document text). */
    if (!parseCustomModelValue(currentModel)) {
        if (statusEl) {
            statusEl.textContent =
                loadCustomProviders().length
                    ? "কোনো মডেল সিলেক্ট করা হয়নি — মডেল "
                        + "পিকার থেকে provider বেছে মডেল "
                        + "আইডি লিখো বা লিস্ট থেকে বাছো।"
                    : "কোনো provider যোগ করা হয়নি — "
                        + "Settings → Providers থেকে একটা "
                        + "provider যোগ করো।";
        }

        return;
    }

    if (statusEl) {
        statusEl.textContent = "AI লিখছে... ⏳";
    }

    const formData = makeFormData({
        message,
        history: "[]",
        use_web_search: "false",
        model: currentModel,
        creativity: String(currentCreativity),
        length: "long",
    });

    /* Phase 5: custom provider — see text chat. */
    appendCustomProviderFields(formData);

    appendAiPersonalization(formData);

    let data = null;

    try {
        data = await apiRequest(
            "/chat",
            {
                method: "POST",
                body: formData,
            }
        );
    } catch (error) {
        if (statusEl) {
            statusEl.textContent =
                (error && error.message) ||
                "AI লিখতে পারেনি।";
        }

        return;
    }

    const text =
        (data && data.reply) || "";

    if (!text.trim()) {
        if (statusEl) {
            statusEl.textContent =
                "AI কিছু লেখেনি। আবার চেষ্টা করো।";
        }

        return;
    }

    if (improve) {
        editor.value = text;
    } else {
        editor.value =
            current.trim()
                ? current + "\n\n" + text
                : text;
    }

    if (statusEl) {
        statusEl.textContent = improve
            ? "Improved ✓ — review and Save."
            : "Written ✓ — review and Save.";
    }

    saveCanvas(false);
}


/* ---------- Image generation dialog (Phase 4) ---------- */

function openImageGenDialog() {
    const dialog =
        document.getElementById("imageGenDialog");

    if (!dialog) {
        return;
    }

    const editRow =
        document.getElementById("imageGenEditRow");

    const statusEl =
        document.getElementById("imageGenStatus");

    if (editRow) {
        editRow.hidden = !selectedImage;
    }

    if (statusEl) {
        statusEl.textContent = "";
    }

    dialog.hidden = false;

    const input =
        document.getElementById("imageGenPrompt");

    if (input) {
        input.focus();
    }
}

function closeImageGenDialog() {
    const dialog =
        document.getElementById("imageGenDialog");

    if (dialog) {
        dialog.hidden = true;
    }
}

async function runImageGen() {
    const promptEl =
        document.getElementById("imageGenPrompt");

    const statusEl =
        document.getElementById("imageGenStatus");

    const prompt =
        (promptEl && promptEl.value || "").trim();

    if (!prompt) {
        if (statusEl) {
            statusEl.textContent =
                "একটা prompt লেখো — কেমন ছবি চাও।";
        }

        return;
    }

    /* Phase 4.1: image editing is disabled on the free
       Pollinations route (it cannot edit from a local
       file), so only the prompt is sent. The edit checkbox
       in the dialog is disabled with a Bengali note. */

    if (statusEl) {
        statusEl.textContent =
            "Image বানানো হচ্ছে... ⏳";
    }

    const formData = new FormData();

    formData.append("prompt", prompt);

    let data = null;

    try {
        data = await apiRequest(
            "/generate-image",
            {
                method: "POST",
                body: formData,
            }
        );
    } catch (error) {
        if (statusEl) {
            statusEl.textContent =
                (error && error.message) ||
                "Image বানানো যায়নি।";
        }

        return;
    }

    if (!data || !data.success) {
        if (statusEl) {
            statusEl.textContent =
                (data && data.error) ||
                "Image বানানো যায়নি।";
        }

        return;
    }

    closeImageGenDialog();

    const chat = getCurrentChat();

    addMessage(
        "user",
        "🖼️ " + prompt,
        null,
        true,
        new Date().toISOString()
    );

    const aiElement = addMessage(
        "ai",
        "Generated image:",
        data.image,
        true,
        new Date().toISOString()
    );

    const content =
        aiElement &&
        aiElement.querySelector(".message-content");

    if (content) {
        const row =
            document.createElement("div");

        row.className =
            "generated-image-actions";

        const downloadBtn =
            document.createElement("button");

        downloadBtn.type = "button";
        downloadBtn.className = "artifact-tool-btn";
        downloadBtn.textContent = "Download";

        downloadBtn.addEventListener(
            "click",
            () => {
                const link =
                    document.createElement("a");

                link.href = data.image;
                link.download = "ms-gpt-image.png";

                document.body.appendChild(link);
                link.click();
                link.remove();
            }
        );

        row.appendChild(downloadBtn);
        content.appendChild(row);
    }

    /* Keep a text-only trace in the chat history —
       the image bytes themselves are NOT saved to D1. */
    if (chat) {
        chat.messages = chat.messages || [];

        chat.messages.push({
            role: "user",
            content: "🖼️ " + prompt,
            created_at: new Date().toISOString(),
        });

        chat.messages.push({
            role: "assistant",
            content: "[Image generated]",
            created_at: new Date().toISOString(),
        });

        conversationHistory.push({
            role: "user",
            content: "🖼️ " + prompt,
        });

        conversationHistory.push({
            role: "assistant",
            content: "[Image generated]",
        });

        if (!privateModeEnabled) {
            saveMessageToCloud(
                chat.id,
                "user",
                "🖼️ " + prompt
            );

            saveMessageToCloud(
                chat.id,
                "assistant",
                "[Image generated]"
            );
        }

        cacheChats();
        renderChatList();
    }
}


/* ---------- Phase 4 wiring ---------- */

(function p4Init() {
    updateDeepResearchButton();

    const deepResearchBtn =
        document.getElementById("deepResearchBtn");

    if (deepResearchBtn) {
        deepResearchBtn.addEventListener(
            "click",
            () => {
                toggleDeepResearch();
                p4ClosePlusMenu();
            }
        );
    }

    const imageGenBtn =
        document.getElementById("imageGenBtn");

    if (imageGenBtn) {
        imageGenBtn.addEventListener(
            "click",
            () => {
                p4ClosePlusMenu();
                openImageGenDialog();
            }
        );
    }

    /* Phase 5 — Live Voice Chat. */
    const liveVoiceBtn =
        document.getElementById("liveVoiceBtn");

    if (liveVoiceBtn) {
        liveVoiceBtn.addEventListener(
            "click",
            () => {
                p4ClosePlusMenu();
                openVoiceChatPanel();
            }
        );
    }

    const canvasBtn =
        document.getElementById("canvasBtn");

    if (canvasBtn) {
        canvasBtn.addEventListener(
            "click",
            () => {
                p4ClosePlusMenu();
                openCanvas();
            }
        );
    }

    const paletteBtn =
        document.getElementById("paletteBtn");

    if (paletteBtn) {
        paletteBtn.addEventListener(
            "click",
            () => {
                if (p4PaletteOpen) {
                    p4ClosePalette();
                } else {
                    p4OpenPalette();
                }
            }
        );
    }

    if (p4PaletteEl) {
        p4PaletteEl.addEventListener(
            "click",
            event => {
                if (event.target === p4PaletteEl) {
                    p4ClosePalette();
                }
            }
        );
    }

    if (p4PaletteInput) {
        p4PaletteInput.addEventListener(
            "input",
            p4RenderPalette
        );

        p4PaletteInput.addEventListener(
            "keydown",
            event => {
                if (event.key === "ArrowDown") {
                    event.preventDefault();

                    p4PaletteSelected = Math.min(
                        p4PaletteSelected + 1,
                        p4PaletteItems.length - 1
                    );

                    p4MarkPaletteSelected();
                } else if (event.key === "ArrowUp") {
                    event.preventDefault();

                    p4PaletteSelected = Math.max(
                        p4PaletteSelected - 1,
                        0
                    );

                    p4MarkPaletteSelected();
                } else if (event.key === "Enter") {
                    event.preventDefault();

                    const item =
                        p4PaletteItems[
                            p4PaletteSelected
                        ];

                    if (item) {
                        p4ClosePalette();
                        item.run();
                    }
                } else if (event.key === "Escape") {
                    event.preventDefault();
                    p4ClosePalette();
                }
            }
        );
    }

    document.addEventListener(
        "keydown",
        event => {
            const isPaletteKey =
                (event.ctrlKey || event.metaKey) &&
                (event.key === "k" ||
                    event.key === "K");

            if (!isPaletteKey) {
                return;
            }

            const tag =
                event.target &&
                event.target.tagName;

            if (tag === "INPUT" || tag === "TEXTAREA") {
                if (p4PaletteOpen) {
                    event.preventDefault();
                    p4ClosePalette();
                }

                return;
            }

            event.preventDefault();

            if (p4PaletteOpen) {
                p4ClosePalette();
            } else {
                p4OpenPalette();
            }
        }
    );

    const artifactClose =
        document.getElementById("artifactClose");

    if (artifactClose) {
        artifactClose.addEventListener(
            "click",
            p4CloseArtifact
        );
    }

    const artifactCopy =
        document.getElementById("artifactCopy");

    if (artifactCopy) {
        artifactCopy.addEventListener(
            "click",
            async () => {
                const artifact =
                    p4Artifacts[p4ActiveArtifact];

                if (!artifact) {
                    return;
                }

                try {
                    await navigator.clipboard.writeText(
                        artifact.code
                    );

                    artifactCopy.textContent =
                        "Copied ✓";

                    setTimeout(
                        () => {
                            artifactCopy.textContent =
                                "Copy code";
                        },
                        1500
                    );
                } catch (error) {
                    artifactCopy.textContent =
                        "Failed";
                }
            }
        );
    }

    const previewToggle =
        document.getElementById(
            "artifactPreviewToggle"
        );

    if (previewToggle) {
        previewToggle.addEventListener(
            "click",
            () => {
                const artifact =
                    p4Artifacts[p4ActiveArtifact];

                const codeEl =
                    document.getElementById(
                        "artifactCode"
                    );

                const previewEl =
                    document.getElementById(
                        "artifactPreview"
                    );

                if (!artifact || !codeEl || !previewEl) {
                    return;
                }

                if (previewEl.hidden) {
                    previewEl.srcdoc = artifact.code;
                    previewEl.hidden = false;
                    codeEl.hidden = true;
                    previewToggle.textContent = "Code";
                } else {
                    previewEl.hidden = true;
                    codeEl.hidden = false;
                    previewToggle.textContent =
                        "Preview";
                }
            }
        );
    }

    const canvasClose =
        document.getElementById("canvasClose");

    if (canvasClose) {
        canvasClose.addEventListener(
            "click",
            closeCanvas
        );
    }

    const canvasSave =
        document.getElementById("canvasSave");

    if (canvasSave) {
        canvasSave.addEventListener(
            "click",
            () => saveCanvas(true)
        );
    }

    const canvasExport =
        document.getElementById("canvasExportPdf");

    if (canvasExport) {
        canvasExport.addEventListener(
            "click",
            p4PrintCanvas
        );
    }

    const canvasWrite =
        document.getElementById("canvasAiWrite");

    if (canvasWrite) {
        canvasWrite.addEventListener(
            "click",
            () => canvasAiWrite(false)
        );
    }

    const canvasImprove =
        document.getElementById("canvasAiImprove");

    if (canvasImprove) {
        canvasImprove.addEventListener(
            "click",
            () => canvasAiWrite(true)
        );
    }

    const imageGenCancel =
        document.getElementById("imageGenCancel");

    if (imageGenCancel) {
        imageGenCancel.addEventListener(
            "click",
            closeImageGenDialog
        );
    }

    const imageGenGo =
        document.getElementById("imageGenGo");

    if (imageGenGo) {
        imageGenGo.addEventListener(
            "click",
            runImageGen
        );
    }

    const imageGenDialog =
        document.getElementById("imageGenDialog");

    if (imageGenDialog) {
        imageGenDialog.addEventListener(
            "click",
            event => {
                if (event.target === imageGenDialog) {
                    closeImageGenDialog();
                }
            }
        );
    }
})();
