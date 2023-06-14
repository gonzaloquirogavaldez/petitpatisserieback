
/// SCRIPT FOR BOOKING.HTML
//Celebration reason enabled script

let celebrationYes = document.getElementById("celebrationYes");
let celebrationNo = document.getElementById("celebrationNo");
let celebrationReason = document.getElementById("celebrationReason");

celebrationYes.addEventListener('click', () => {
    if (celebrationReason.disabled){
        celebrationReason.disabled = false;
    };
})

celebrationNo.addEventListener('click', () => {
    if (!celebrationReason.disabled){
        celebrationReason.disabled = true;
    }
})


// Children age enabled script
let childrenYes = document.getElementById("childrenYes");
let childrenNo = document.getElementById("childrenNo");
let childrenAgeBooking = document.getElementById("childrenAgeBooking");

childrenYes.addEventListener('click', () => {
    if (childrenAgeBooking.disabled){
        childrenAgeBooking.disabled = false;
    };
})

childrenNo.addEventListener('click', () => {
    if (!childrenAgeBooking.disabled){
        childrenAgeBooking.disabled = true;
    }
})