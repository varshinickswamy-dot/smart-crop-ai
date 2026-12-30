const API = "http://127.0.0.1:5000";


// ======================================
// LOAD YIELD DATASET OPTIONS (DROPDOWNS)
// ======================================
async function loadYieldOptions(){

    try{

        const res = await fetch(API + "/get-yield-options");
        const data = await res.json();

        fillDropdown("area", data.areas);
        fillDropdown("crop", data.crops);
        fillDropdown("year", data.years);

    }
    catch(error){
        console.error("Failed to load yield options", error);
    }

}


function fillDropdown(id, values){

    const select = document.getElementById(id);

    values.forEach(val => {

        const option = document.createElement("option");

        option.value = val;
        option.textContent = val;

        select.appendChild(option);

    });

}


// load dropdowns when page opens
window.onload = loadYieldOptions;



// ================================
// DISEASE DETECTION
// ================================
async function detectDisease(){

    const fileInput = document.getElementById("image");
    const result = document.getElementById("diseaseResult");

    if(fileInput.files.length === 0){
        alert("Please upload an image first");
        return;
    }

    result.innerText = "Detecting disease...";

    try{
        let form = new FormData();
        form.append("image", fileInput.files[0]);

        const res = await fetch(API + "/predict_disease", {
            method: "POST",
            body: form
        });

        const data = await res.json();

        result.innerHTML = `
            Disease: <b>${data.disease}</b><br>
            Confidence: ${data.confidence} %
        `;
    }
    catch(error){
        console.error(error);
        result.innerText = "Server error!";
    }
}


// ================================
// CROP RECOMMENDATION
// ================================
async function recommendCrop(){

    const result = document.getElementById("cropResult");

    let N  = document.getElementById("N").value;
    let P  = document.getElementById("P").value;
    let K  = document.getElementById("K").value;
    let temp = document.getElementById("temp").value;
    let hum  = document.getElementById("hum").value;
    let ph   = document.getElementById("ph").value;
    let rain = document.getElementById("rain").value;

    if(!N || !P || !K || !temp || !hum || !ph || !rain){
        alert("Please fill all fields");
        return;
    }

    result.innerText = "Predicting crop...";

    try{
        const res = await fetch(API + "/predict_crop",{
            method:"POST",
            headers:{ "Content-Type":"application/json" },
            body: JSON.stringify({
                N: Number(N),
                P: Number(P),
                K: Number(K),
                temp: Number(temp),
                humidity: Number(hum),
                ph: Number(ph),
                rainfall: Number(rain)
            })
        });

        const data = await res.json();
        result.innerText = "Recommended Crop: " + data.crop;
    }
    catch(error){
        console.error(error);
        result.innerText = "Server error!";
    }
}


// ================================
// YIELD PREDICTION
// ================================
async function predictYield(){

    const result = document.getElementById("yieldResult");

    let area = document.getElementById("area").value;
    let crop = document.getElementById("crop").value;
    let year = document.getElementById("year").value;

    if(!area || !crop || !year){
        alert("Please fill all fields");
        return;
    }

    result.innerText = "Predicting yield...";

    try{
        const res = await fetch(API + "/predict_yield",{
            method:"POST",
            headers:{ "Content-Type":"application/json" },
            body: JSON.stringify({
                area: area,
                crop: crop,
                year: Number(year)
            })
        });

        const data = await res.json();
        result.innerText = "Predicted Yield: " + data.yield;
    }
    catch(error){
        console.error(error);
        result.innerText = "Server error!";
    }
}