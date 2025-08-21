// $(document).ready(function() {
//     waitRoxMbvideo();
// });
window.addEventListener('load', function() {
    waitRoxMbvideo();
})

function waitRoxMbvideo(history=false) {
    if(history){
        year = new Date().getFullYear() + 1;
        var countDownDate = new Date("April 6, " + year + " 18:00:00").getTime();
    }
    var countDownDate = new Date("April 6, 2021 18:00:00").getTime();

    // Update the count down every 1 second
    var x = setInterval(function() {

        // Get today's date and time
        var now = new Date().getTime();

        // Find the distance between now and the count down date
        var distance = countDownDate - now;

        // Time calculations for days, hours, minutes and seconds
        var hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        var minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        var seconds = Math.floor((distance % (1000 * 60)) / 1000);

        // Output the result in an element with id="demo"
        document.getElementById("time1").innerHTML = hours;
        document.getElementById("time2").innerHTML = minutes;
        document.getElementById("time3").innerHTML = seconds;
        // If the count down is over, write some text 
        if (distance < 0) {
            clearInterval(x);
            $("#checkRoxMb").fadeOut(0);
            $("#time1").fadeOut(500);
            $("#time2").fadeOut(500);
            $("#time3").fadeOut(500);
            $("#checkRoxMb").fadeIn(5000);
            document.getElementById("checkRoxMb").innerHTML = "Poczekaj na Film RoxMb";

        }
    }, 1000);

}




// $(document).ready(function() {
//     waitRoxMbvideo();
// });
// window.addEventListener('load', function() {
//     waitRoxMbvideo();
// })
waitRoxMbvideo();