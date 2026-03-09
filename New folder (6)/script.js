function toggleMode() {
    document.body.classList.toggle("dark");
}

function calculateBMI() {
    let w = document.getElementById("weight").value;
    let h = document.getElementById("height").value / 100;

    if (!w || !h) {
        document.getElementById("result").innerText = "Enter valid values";
        return;
    }

    let bmi = (w / (h * h)).toFixed(2);
    document.getElementById("result").innerText = "Your BMI = " + bmi;
}

function filterWorkout(level) {
    let items = document.querySelectorAll("#workoutList li");

    items.forEach(item => {
        if (level === "all" || item.classList.contains(level))
            item.style.display = "list-item";
        else
            item.style.display = "none";
    });
}

function submitForm() {
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;

    if (name === "" || email === "") {
        document.getElementById("msg").innerText = "Please fill all fields";
    } else {
        document.getElementById("msg").innerText = "Form submitted successfully!";
    }
}