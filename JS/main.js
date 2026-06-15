const volunteers =
JSON.parse(localStorage.getItem("volunteers")) || [];

const volunteerCount =
document.getElementById("volunteerCount");

if(volunteerCount){
    volunteerCount.innerText = volunteers.length;
}

const darkBtn =
document.getElementById("darkBtn");

if(localStorage.getItem("theme") === "dark"){
    document.body.classList.add("dark");
}

if(darkBtn){

    darkBtn.addEventListener("click",()=>{

        document.body.classList.toggle("dark");

        if(document.body.classList.contains("dark")){
            localStorage.setItem("theme","dark");
            darkBtn.innerHTML = "Light Mode";
        }
        else{
            localStorage.setItem("theme","light");
            darkBtn.innerHTML = "Dark Mode";
        }

    });

}

function showAlert(message,type="success"){

    const alertBox =
    document.createElement("div");

    alertBox.className =
    `alert alert-${type} position-fixed top-0 start-50 translate-middle-x mt-3`;

    alertBox.style.zIndex = "9999";

    alertBox.innerText = message;

    document.body.appendChild(alertBox);

    setTimeout(()=>{
        alertBox.remove();
    },3000);

}

function saveDonation(donor){

    let donations =
    JSON.parse(localStorage.getItem("donations")) || [];

    donations.push(donor);

    localStorage.setItem(
        "donations",
        JSON.stringify(donations)
    );

}

function getDonations(){

    return JSON.parse(
        localStorage.getItem("donations")
    ) || [];

}

function clearVolunteers(){

    localStorage.removeItem("volunteers");

    location.reload();

}

function clearDonations(){

    localStorage.removeItem("donations");

    location.reload();

}