const BASE_URL = "http://localhost:5000";

// ✅ Calculate BMI + Advanced Nutrition Plan
async function calculateBMI() {
    const height = parseFloat(document.getElementById("height").value);
    const weight = parseFloat(document.getElementById("weight").value);

    // 🔒 Validation
    if (!height || !weight || height <= 0 || weight <= 0) {
        alert("Please enter valid height and weight!");
        return;
    }

    try {
        // 🔄 Call backend
        const res = await fetch(`${BASE_URL}/bmi`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ height, weight })
        });

        const data = await res.json();

        // 🎯 Show BMI result
        document.getElementById("result").innerText =
            `BMI: ${data.bmi} (${data.category})`;

        // ============================
        // 🧠 ADVANCED NUTRITION LOGIC
        // ============================

        let calories = 0;

        if (data.category === "Underweight") {
            calories = 2800;
        } else if (data.category === "Normal") {
            calories = 2200;
        } else if (data.category === "Overweight") {
            calories = 1800;
        } else {
            calories = 1500;
        }

        // Macronutrient ratios
        let carbsRatio = 0.5;
        let proteinRatio = 0.25;
        let fatRatio = 0.25;

        // Function to calculate macros
        function getMealMacros(mealCalories) {
            return {
                carbs: ((mealCalories * carbsRatio) / 4).toFixed(1),
                protein: ((mealCalories * proteinRatio) / 4).toFixed(1),
                fats: ((mealCalories * fatRatio) / 9).toFixed(1),
                calories: mealCalories
            };
        }

        // Split calories
        let breakfast = getMealMacros(Math.round(calories * 0.3));
        let lunch = getMealMacros(Math.round(calories * 0.4));
        let dinner = getMealMacros(Math.round(calories * 0.3));

        // 📊 Display Diet Plan
        let diet = `
        <b>📊 Daily Nutrition Plan (${calories} kcal)</b><br><br>

        🍳 <b>Breakfast (30%)</b><br>
        Carbs: ${breakfast.carbs} g<br>
        Protein: ${breakfast.protein} g<br>
        Fats: ${breakfast.fats} g<br>
        Calories: ${breakfast.calories} kcal<br><br>

        🍛 <b>Lunch (40%)</b><br>
        Carbs: ${lunch.carbs} g<br>
        Protein: ${lunch.protein} g<br>
        Fats: ${lunch.fats} g<br>
        Calories: ${lunch.calories} kcal<br><br>

        🍲 <b>Dinner (30%)</b><br>
        Carbs: ${dinner.carbs} g<br>
        Protein: ${dinner.protein} g<br>
        Fats: ${dinner.fats} g<br>
        Calories: ${dinner.calories} kcal<br><br>

        👉 Macronutrient Ratio: 50% Carbs | 25% Protein | 25% Fats
        `;

        document.getElementById("diet").innerHTML = diet;

        // ============================
        // 💾 SAVE DATA TO DATABASE
        // ============================
        await fetch(`${BASE_URL}/bmi/save`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                height,
                weight,
                bmi: data.bmi,
                category: data.category
            })
        });

        // 🔄 Reload history
        loadHistory();

    } catch (err) {
        console.error("Error:", err);
        alert("Backend not running!");
    }
}

// ============================
// 📜 LOAD BMI HISTORY
// ============================
async function loadHistory() {
    try {
        const res = await fetch(`${BASE_URL}/bmi/history`);
        const data = await res.json();

        const table = document.getElementById("historyTable");

        // Safety check
        if (!table) return;

        table.innerHTML = "";

        data.forEach(item => {
            const row = `
                <tr>
                    <td>${item.height}</td>
                    <td>${item.weight}</td>
                    <td>${item.bmi}</td>
                    <td>${item.category}</td>
                    <td>${new Date(item.created_at).toLocaleString()}</td>
                </tr>
            `;
            table.innerHTML += row;
        });

    } catch (err) {
        console.error("History Error:", err);
    }
}

// ============================
// 🚀 AUTO LOAD HISTORY
// ============================
window.onload = loadHistory;