const form = document.getElementById("appointmentForm");
const success = document.getElementById("successMessage");

form.addEventListener("submit", function(e){
    e.preventDefault();

    const name = document.getElementById("name").value;
    const phone = document.getElementById("phone").value;
    const service = document.getElementById("service").value;
    const date = document.getElementById("date").value;
    const time = document.getElementById("time").value;

    if(
        name === "" ||
        phone === "" ||
        service === "" ||
        date === "" ||
        time === ""
    ){
        alert("Please fill in all required fields.");
        return;
    }

    success.style.display = "block";

    form.reset();

    setTimeout(() => {
        success.style.display = "none";
    }, 4000);
});