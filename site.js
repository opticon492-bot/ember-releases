const $ = selector => document.querySelector(selector);
const samples = [...document.querySelectorAll(".swatches button")];
for (const sample of samples) {
  sample.addEventListener("click", () => {
    const label = sample.getAttribute("aria-label");
    for (const option of samples) option.setAttribute("aria-pressed",String(option === sample));
    $("#sculpture").src = sample.dataset.image + ".jpg";
    $("#sculpture").alt = "A ribbed knot rendered in Ember with a " + label.toLowerCase() + " finish";
    $("#finish").textContent = label;
  });
}
const modal = $("dialog");
const clip = $("dialog video");
$("#play").onclick = () => {
  $(".projects video").pause();
  modal.showModal();
  clip.currentTime = 0;
  clip.play().catch(()=>{});
};
$("#close").onclick = () => modal.close();
modal.onclick = e => { if(e.target===modal) modal.close(); };
modal.onclose = () => clip.pause();
