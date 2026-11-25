const startedDialog = document.createElement("dialog");
startedDialog.className = "started-dialog";
startedDialog.setAttribute("aria-labelledby", "startedDialogTitle");
startedDialog.setAttribute("aria-describedby", "startedDialogDescription");
startedDialog.innerHTML = `
    <button class="started-dialog-close" type="button" aria-label="Close dialog">&times;</button>
    <p class="started-dialog-eyebrow">GET STARTED</p>
    <h2 id="startedDialogTitle">Building a stronger future</h2>
    <p id="startedDialogDescription">Rehoboth delivers industrial, commercial, residential, and infrastructure construction with a focus on quality, safety, and dependable project delivery.</p>
    <div class="started-dialog-info">
        <p><strong>Consultation and planning</strong><span>Project requirements, site needs, and delivery approach.</span></p>
        <p><strong>Construction and development</strong><span>Practical solutions for a range of building and infrastructure needs.</span></p>
        <p><strong>Quality-focused handover</strong><span>Careful coordination from the early stages through completion.</span></p>
    </div>
`;
document.body.append(startedDialog);

document.querySelectorAll(".get-started").forEach((link) => {
    link.addEventListener("click", (event) => {
        if (typeof startedDialog.showModal !== "function") {
            return;
        }
        event.preventDefault();
        startedDialog.showModal();
    });
});

startedDialog.querySelector(".started-dialog-close").addEventListener("click", () => {
    startedDialog.close();
});

startedDialog.addEventListener("click", (event) => {
    if (event.target === startedDialog) {
        startedDialog.close();
    }
});
