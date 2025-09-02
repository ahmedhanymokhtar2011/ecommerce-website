const form = document.getElementById("form_contact");

if (form) {
    form.addEventListener("submit", (e) => {
        e.preventDefault(); // يمنع الريلود

        // نتأكد الأول أن الـ cart متحدث
        updateCart();

        // نبعته لـ Google Script
        fetch(form.action, {
            method: "POST",
            body: new FormData(form)
        })
        .then(response => response.text())
        .then(data => {
            alert("تم إرسال الأوردر بنجاح ✅");
            localStorage.removeItem("cart"); // يفضي السلة بعد الإرسال
            updateCart();
        })
        .catch(error => {
            alert("حصل خطأ أثناء الإرسال ❌");
            console.error(error);
        });
    });
}
