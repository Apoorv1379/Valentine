const yes = document.getElementById("yes");
const no = document.getElementById("no");
const question = document.getElementById("question");
const answer = document.getElementById("answer");
const celebration = document.getElementById("celebration");
const content = document.getElementById("content");
const reveals = document.querySelectorAll(".reveal");
const storyStart = document.getElementById("storyStart");
const hearts = document.getElementById("hearts");

/* ❌ NO BUTTON — UNTOUCHABLE */
function escapeNo(){
  const x = Math.random() * (window.innerWidth - 200);
  const y = Math.random() * (window.innerHeight - 200);
  no.style.position = "fixed";
  no.style.left = `${x}px`;
  no.style.top = `${y}px`;
}

["mouseenter","touchstart","click"].forEach(evt =>
  no.addEventListener(evt, escapeNo)
);

/* Reveal on scroll */
function revealOnScroll(){
  const trigger = window.innerHeight * 0.85;
  reveals.forEach(el=>{
    if(el.getBoundingClientRect().top < trigger){
      el.classList.add("visible");
    }
  });
}
window.addEventListener("scroll", revealOnScroll);

/* Background gradient shift */
window.addEventListener("scroll",()=>{
  const docHeight = document.body.scrollHeight - window.innerHeight;
  const p = docHeight > 0 ? window.scrollY / docHeight : 0;
  document.body.style.backgroundPosition = `0% ${p*100}%`;
});

/* Floating hearts */
function startHearts(){
  hearts.classList.remove("hidden");
  setInterval(()=>{
    const h=document.createElement("span");
    h.textContent="💖";
    h.style.left=Math.random()*100+"vw";
    hearts.appendChild(h);
    setTimeout(()=>h.remove(),14000);
  },900);
}

/* YES FLOW */
yes.addEventListener("click",()=>{
  question.classList.add("hidden");
  answer.classList.remove("hidden");

  celebration.classList.remove("hidden");
  startHearts();

  setTimeout(()=>{
    celebration.classList.add("hidden");
    content.classList.remove("hidden");

    storyStart.scrollIntoView({
      behavior:"smooth",
      block:"center"
    });

    revealOnScroll();
  },2600);
});






