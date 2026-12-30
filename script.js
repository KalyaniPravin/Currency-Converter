const BASE_URL = "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies";

const dropdowns = document.querySelectorAll(".dropdown select");
const btn = document.querySelector("form button");
const fromCurr = document.querySelector(".from select");
const toCurr = document.querySelector(".to select");
const msg = document.querySelector(".msg");



for(let select of dropdowns){
    for (currCode in countryList){
        let newOption = document.createElement("option");
        newOption.innerText = currCode;
        newOption.value = currCode;

        if(select.name === "from" && currCode === "USD"){
            newOption.selected = "selected";
        }else if(select.name === "to" && currCode === "INR"){
            newOption.selected = "selected";
        }
        select.append(newOption);
    }

    select.addEventListener("change",(evt)=>{
        updateFlag(evt.target);
    });
}


const updateExchangeRate = async () => {
    let amount = document.querySelector(".amount input");
    let amtVal = Number(amount.value);

    if (!Number.isFinite(amtVal) || amtVal <= 0) {
        amtVal = 1;
        amount.value = "1";
    }

    const from = fromCurr.value.toLowerCase();
    const to = toCurr.value.toLowerCase();

    const URL = `${BASE_URL}/${from}.json`;
    const fallbackURL = `https://latest.currency-api.pages.dev/v1/currencies/${from}.json`;

    try {
        let response = await fetch(URL);

        // Try fallback API if the main API fails
        if (!response.ok) {
            response = await fetch(fallbackURL);
        }

        if (!response.ok) {
            throw new Error("Exchange rate API unavailable");
        }

        const data = await response.json();
        const rate = data[from][to];

        if (rate === undefined || !Number.isFinite(rate)) {
            throw new Error("Currency rate not available");
        }

        const finalAmount = amtVal * rate;

        msg.innerText =
            `${amtVal} ${fromCurr.value} = ${finalAmount.toFixed(2)} ${toCurr.value}`;

    } catch (error) {
        console.error("API Error:", error);
        msg.innerText = "Unable to get exchange rate. Please try again.";
    }
};

const updateFlag = (element) =>{
    let currCode = element.value;
    let countryCode = countryList[currCode];
    let newSrc =`https://flagsapi.com/${countryCode}/flat/64.png`;
    let img =element.parentElement.querySelector("img");
    img.src = newSrc;
};


btn.addEventListener("click", (evt)=>{
    evt.preventDefault();
    updateExchangeRate();
});

window.addEventListener("load",()=>{
    updateExchangeRate();
})