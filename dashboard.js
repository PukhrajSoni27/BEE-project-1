// async function convert() {
//     let amount = document.getElementById("amount").value;
//     let from = document.getElementById("from").selectedOptions[0].value;
//     let to = document.getElementById("to").selectedOptions[0].value;
// alert("From: " + from + " To: " + to);
//     if (amount == "") {
//         alert("Please enter amount");
//         return;
//     }

//     let response = await fetch("https://v6.exchangerate-api.com/v6/5c5c9a5219ca313865cd8a94/latest/USD");
  
//     let data = await response.json();
//       console.log(response);
//     let rate = data.conversion_rates.AED
//     let result = amount * rate;
//     alert("Conversion Rate: " + result.toFixed(2));
//     document.getElementById("result").innerHTML =
//         amount + " " + from + " = " + result.toFixed(2) + " " + to;

// }


async function convert() {

    let amount = document.getElementById("amount").value;
    let from = document.getElementById("from").selectedOptions[0].value;
    let to = document.getElementById("to").selectedOptions[0].value;

    if (amount == "") {
        alert("Please enter amount");
        return;
    }
    let response = await fetch(
        "https://v6.exchangerate-api.com/v6/5c5c9a5219ca313865cd8a94/latest/" + from
    );

    let data = await response.json();
    let rate = data.conversion_rates[to];
    let result = amount * rate;
    document.getElementById("result").innerHTML =
        amount + " " + from + " = " + result.toFixed(2) + " " + to;
}