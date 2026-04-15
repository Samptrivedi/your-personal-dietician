async function calculateBMI() {
    const height = document.getElementById("height").value;
    const weight = document.getElementById("weight").value;

    const res = await fetch("http://localhost:5000/bmi", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({ height, weight })
    });

    const data = await res.json();

    document.getElementById("result").innerText =
        `BMI: ${data.bmi} (${data.category})`;

    let diet = "";

    if (data.category === "Underweight")
        diet = "High calorie diet (Milk, Nuts, Rice)";
    else if (data.category === "Normal")
        diet = "Balanced diet (Protein + Veggies)";
    else
        diet = "Low carb diet (Salads, Lean Protein)";

    document.getElementById("diet").innerText = diet;
}