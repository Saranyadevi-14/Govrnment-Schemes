const steps = document.querySelectorAll(".form-step");
const stepHeader = document.querySelectorAll(".step");
const nextBtns = document.querySelectorAll(".btn-next");
const prevBtns = document.querySelectorAll(".btn-prev");
let formStepIndex = 0;

function updateProgressLine() {
  const activeIndex = formStepIndex;
  const totalSteps = stepHeader.length - 1;
  const percent = (activeIndex / totalSteps) * 80;
  document.querySelector(".step-header").style.setProperty("--progress", percent + "%");
}

nextBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    steps[formStepIndex].classList.remove("current");
    stepHeader[formStepIndex].classList.remove("current");
    stepHeader[formStepIndex].classList.add("completed");
    formStepIndex++;
    steps[formStepIndex].classList.add("current");
    stepHeader[formStepIndex].classList.add("current");
    updateProgressLine();
  });
});

prevBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    steps[formStepIndex].classList.remove("current");
    stepHeader[formStepIndex].classList.remove("current");
    formStepIndex--;
    steps[formStepIndex].classList.add("current");
    stepHeader[formStepIndex].classList.add("current");
    updateProgressLine();
  });
});

document.getElementById("multiStepForm").addEventListener("submit", function(e){
  e.preventDefault();
  document.getElementById("successPopup").style.display = "block";
});

document.getElementById("closePopup").addEventListener("click", function(){
  document.getElementById("successPopup").style.display = "none";
});
updateProgressLine();