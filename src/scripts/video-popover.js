export function initVideoPopover() {
    /** @type {NodeListOf<HTMLAnchorElement>} */
    const videoLinks = document.querySelectorAll(
        ".portfolio-card-icons-item-link[aria-label='Video']",
    );
    /** @type {HTMLDivElement} */
    const popover = document.querySelector(".video-popover");
    /** @type {HTMLVideoElement} */
    const video = popover?.querySelector("video");

    if (!popover || !video) {
        console.error("Could not retrieve video popover or video element");

        return;
    }

    for (let videoLink of videoLinks) {
        videoLink.addEventListener("click", async function handleVideoPopover(event) {
            event.preventDefault();

            video.src = videoLink.href;
            popover.showPopover();

            try {
                await video.play();
            } catch (error) {
                // AbortError: popover closed (or a new src loaded) before playback started
                if (error.name !== "AbortError") {
                    console.error("Video playback failed:", error);
                }
            }
        });
    }

    popover.addEventListener("toggle", function handleVideoPopoverCloseCleanup(event) {
        if (event.newState === "closed") {
            video.pause();
            // Remove src + load() fully unloads the video (stops download, frees buffer).
            // Avoid src = "": it triggers a failed load and fires an error event.
            video.removeAttribute("src");
            video.load();
        }
    });
}
