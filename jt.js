const form = document.getElementById("contactForm");

if (form) {
  form.onsubmit = function(e) {
    e.preventDefault();
    const name = document.getElementById("name").value;
    const service = document.getElementById("service").value;
    alert("شكراً " + name + "\nنوع الطلب: " + service);
    form.reset();
  };
}