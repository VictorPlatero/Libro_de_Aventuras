function startFlowerAnimations() {
    document.body?.classList.remove("container");
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", startFlowerAnimations, { once: true });
} else {
    startFlowerAnimations();
}

window.addEventListener("load", startFlowerAnimations, { once: true });
window.setTimeout(startFlowerAnimations, 500);
