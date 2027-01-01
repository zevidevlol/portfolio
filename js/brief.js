window.ZEVI = window.ZEVI || {};

window.ZEVI.copyTextWithFallback = async function copyTextWithFallback(text, fallbackTextarea) {
  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fall through to manual selection
    }
  }
  const el = fallbackTextarea || document.createElement("textarea");
  let temp = false;
  if (!fallbackTextarea) {
    temp = true;
    el.value = text;
    el.style.position = "fixed";
    el.style.opacity = "0";
    document.body.appendChild(el);
  }
  el.focus();
  el.select();
  let ok = false;
  try {
    ok = document.execCommand("copy");
  } catch {
    ok = false;
  }
  if (temp) el.remove();
  return ok;
};

window.ZEVI.initBriefAndDoors = function initBriefAndDoors() {
  const { contact } = window.ZEVI.DATA;
  const copyTextWithFallback = window.ZEVI.copyTextWithFallback;

  const discordProfileBtn = document.querySelector("[data-discord-profile]");
  const discordInviteBtn = document.querySelector("[data-discord-invite]");

  if (discordProfileBtn && contact.discordProfileUrl) {
    discordProfileBtn.href = contact.discordProfileUrl;
  }

  if (discordInviteBtn) {
    if (contact.discordInviteUrl) {
      discordInviteBtn.href = contact.discordInviteUrl;
      discordInviteBtn.hidden = false;
    } else {
      discordInviteBtn.hidden = true;
    }
  }

  const githubDoor = document.querySelector("[data-door-github]");
  const githubStatus = document.querySelector("[data-github-status]");
  if (githubDoor) {
    if (contact.githubUrl) {
      githubDoor.href = contact.githubUrl;
      githubDoor.setAttribute("target", "_blank");
      githubDoor.setAttribute("rel", "noopener noreferrer");
      if (githubStatus) githubStatus.textContent = "Open profile ↗";
    } else {
      githubDoor.removeAttribute("href");
      githubDoor.setAttribute("aria-disabled", "true");
      if (githubStatus) githubStatus.textContent = "TODO: add GitHub URL in js/data.js";
    }
  }

  const bbbDoor = document.querySelector("[data-door-bbb]");
  if (bbbDoor) {
    if (contact.builtByBitUrl) {
      bbbDoor.href = contact.builtByBitUrl;
      bbbDoor.hidden = false;
    } else {
      bbbDoor.hidden = true;
    }
  }

  const serviceSelect = document.getElementById("brief-service");
  const ideaInput = document.getElementById("brief-idea");
  const deadlineInput = document.getElementById("brief-deadline");
  const budgetInput = document.getElementById("brief-budget");
  const previewArea = document.getElementById("brief-preview");
  const copyOpenBtn = document.getElementById("brief-copy-open");
  const briefFeedback = document.getElementById("brief-feedback");

  function updateBriefPreview() {
    if (!previewArea) return;
    const service = serviceSelect?.value || "Custom Minecraft plugin";
    const idea = ideaInput?.value.trim() || "[Describe what you want built]";
    const deadline = deadlineInput?.value.trim() || "Flexible";
    const budget = budgetInput?.value.trim();

    const lines = [
      `Hey Zevi,`,
      `Service: ${service}`,
      `Idea: ${idea}`,
      `Deadline: ${deadline}`,
    ];
    if (budget) lines.push(`Budget: ${budget}`);
    previewArea.value = lines.join("\n");
  }

  [serviceSelect, ideaInput, deadlineInput, budgetInput].forEach((el) => {
    el?.addEventListener("input", updateBriefPreview);
    el?.addEventListener("change", updateBriefPreview);
  });
  updateBriefPreview();

  copyOpenBtn?.addEventListener("click", async () => {
    updateBriefPreview();
    const copied = await copyTextWithFallback(previewArea.value, previewArea);
    if (briefFeedback) {
      briefFeedback.textContent = copied
        ? "Brief copied. Opening Discord..."
        : "Clipboard blocked — brief text is selected for manual copy.";
    }
    const targetUrl = contact.discordProfileUrl || contact.discordInviteUrl;
    if (targetUrl) {
      window.open(targetUrl, "_blank", "noopener,noreferrer");
    }
  });
};
