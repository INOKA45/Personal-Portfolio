// typing animation
const text = ["Python Developer", "Frontend Developer", "UI Designer"];
let i = 0, j = 0, current = "", isDeleting = false;

function type(){
  current = text[i];

  if(isDeleting){
    j--;
  } else {
    j++;
  }

  document.querySelector(".typing").textContent = current.substring(0,j);

  if(!isDeleting && j === current.length){
    isDeleting = true;
    setTimeout(type,1000);
    return;
  }

  if(isDeleting && j === 0){
    isDeleting = false;
    i = (i+1)%text.length;
  }

  setTimeout(type,100);
}
type();

// scroll top
let btn = document.getElementById("topBtn");

window.onscroll = () => {
  if(window.scrollY > 300){
    btn.style.display = "block";
  } else {
    btn.style.display = "none";
  }
};

btn.onclick = () => window.scrollTo({top:0, behavior:"smooth"});
// PROJECT CARD MOUSE GLOW FOLLOW
document.querySelectorAll(".card").forEach(card => {
  card.addEventListener("mousemove", (e) => {
    let rect = card.getBoundingClientRect();
    let x = e.clientX - rect.left;
    let y = e.clientY - rect.top;

    card.style.setProperty("--x", `${x}px`);
    card.style.setProperty("--y", `${y}px`);
  });
});

/* =========================
   PREMIUM SCROLL REVEAL
========================= */

const reveals = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("active");
      }
    });
  },
  {
    threshold: 0.15,
  }
);

reveals.forEach((el) => observer.observe(el));

// SCROLL NAV ACTIVE STATE

const sections = document.querySelectorAll("section");
const dots = document.querySelectorAll(".dot");

window.addEventListener("scroll", () => {

  let current = "";

  sections.forEach(section => {
    const top = section.offsetTop;
    if (scrollY >= top - 150) {
      current = section.getAttribute("id");
    }
  });

  dots.forEach(dot => {
    dot.classList.remove("active");
    if (dot.getAttribute("href") === "#" + current) {
      dot.classList.add("active");
    }
  });

});

// =========================
// SECTION ZOOM SCROLL EFFECT
// =========================

const allSections = document.querySelectorAll("section");

window.addEventListener("scroll", () => {

  allSections.forEach(section => {

    const rect = section.getBoundingClientRect();

    // if section is in center-ish view
    if (rect.top < window.innerHeight * 0.75 &&
        rect.bottom > window.innerHeight * 0.25) {

      section.classList.add("active-section");
    } else {
      section.classList.remove("active-section");
    }

  });

});

// CONTACT FORM
const form = document.querySelector(".contact-form");
const sendBtn = document.getElementById("sendBtn");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  sendBtn.innerHTML = "Sending...";
  sendBtn.disabled = true;

  const data = new FormData(form);

  const response = await fetch(form.action, {
    method: "POST",
    body: data,
    headers: {
      Accept: "application/json",
    },
  });

  if (response.ok) {
    sendBtn.innerHTML = "Message Sent ✨";
    form.reset();

    setTimeout(() => {
      sendBtn.innerHTML = "Send Message";
      sendBtn.disabled = false;
    }, 2500);

  } else {
    sendBtn.innerHTML = "Try Again";
    sendBtn.disabled = false;
  }
});