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
        videoLink.addEventListener("click", function handleVideoPopover(event) {
            event.preventDefault();

            video.src = videoLink.href;
            popover.showPopover();
            video.play();
        });
    }

    popover.addEventListener("toggle", function handleVideoPopoverCloseCleanup(event) {
        if (event.newState === "closed") {
            video.pause();
            video.src = "";
        }
    });
}
