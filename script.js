const toggle=document.querySelector("#toggle"),nav=document.querySelector("#nav");toggle.addEventListener("click",()=>{nav.classList.toggle("open");toggle.textContent=nav.classList.contains("open")?"✕":"☰"});nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("open");toggle.textContent="☰"}));document.querySelector("#year").textContent=new Date().getFullYear();const topBtn=document.querySelector("#top");window.addEventListener("scroll",()=>topBtn.style.display=window.scrollY>450?"block":"none",{passive:true});topBtn.addEventListener("click",()=>window.scrollTo({top:0,behavior:"smooth"}));


// Product enquiry: prepare an email draft without sending data to a server.
const enquiryForm = document.querySelector("#product-enquiry");
if (enquiryForm) {
  const productSelect = document.querySelector("#enquiry-product");
  document.querySelectorAll(".enquiry-link").forEach(link => {
    link.addEventListener("click", () => {
      if (productSelect) productSelect.value = link.dataset.product || "";
    });
  });

  enquiryForm.addEventListener("submit", event => {
    event.preventDefault();
    const formData = new FormData(enquiryForm);
    const name = String(formData.get("name") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const phone = String(formData.get("phone") || "").trim();
    const product = String(formData.get("product") || "").trim();
    const message = String(formData.get("message") || "").trim();
    const subject = encodeURIComponent(`Product enquiry: ${product}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nPhone: ${phone || "Not provided"}\nProduct: ${product}\n\nRequirements:\n${message || "Not provided"}`
    );
    document.querySelector("#form-status").textContent =
      "Your email app should open with the enquiry ready. Please review and send it.";
    window.location.href = `mailto:flexmodifysolutions@gmail.com?subject=${subject}&body=${body}`;
  });
}
