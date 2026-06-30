// Header btn
const menuBtn =
document.getElementById("menuBtn");

const navMenu =
document.getElementById("navMenu");


menuBtn.addEventListener("click",()=>{

    menuBtn.classList.toggle("active");

    navMenu.classList.toggle("active");

});

// flatpicker
// flatpickr("#dateRange",{
//     mode:"range",
//     minDate:"today",
//     dateFormat:"d M Y",
//     showMonths:2,
//     disableMobile:true,
//      onDayCreate: function(dObj, dStr, fp, dayElem) {


//         const prices = {

//             "2026-06-29": "$120",
//             "2026-06-30": "$150",
//             "2026-07-01": "$180",
//             "2026-07-02": "$90",
//             "2026-07-03": "$210"

//         };


//         let date =
//         dayElem.dateObj.toISOString().split("T")[0];


//         if(prices[date]){


//             let price =
//             document.createElement("span");


//             price.className =
//             "date-price";


//             price.innerHTML =
//             prices[date];


//             dayElem.appendChild(price);

//         }

//     }

// });

flatpickr("#dateRange",{

    mode:"range",

    minDate:"today",

    dateFormat:"d M Y",

    showMonths: window.innerWidth <= 768 ? 1 : 2,

    disableMobile:true,


    onDayCreate: function(dObj, dStr, fp, dayElem) {


        const prices = {

            "2026-06-29": "$120",
            "2026-06-30": "$150",
            "2026-07-01": "$180",
            "2026-07-02": "$90",
            "2026-07-03": "$210"

        };


        let date =
        dayElem.dateObj.toISOString().split("T")[0];


        if(prices[date]){


            let price =
            document.createElement("span");


            price.className="date-price";


            price.innerHTML =
            prices[date];


            dayElem.appendChild(price);

        }

    },


    onChange:function(selectedDates, dateStr, instance){


        // mobile only
        if(window.innerWidth <= 768){

            if(selectedDates.length === 1){

                // move to next month after start date
                instance.jumpToDate(
                    new Date(
                        selectedDates[0].getFullYear(),
                        selectedDates[0].getMonth()+1,
                        1
                    )
                );

            }

        }


    }

});


// For load more btn 
const moreBtn = document.getElementById("loadDestination");
const hiddenCards = document.querySelectorAll(".hidden-destination");
moreBtn.addEventListener("click",()=>{
    hiddenCards.forEach(card=>{
        card.classList.add("show");
    });
    moreBtn.style.display = "none";
});


// Like Button
document.querySelectorAll(".wishlist-btn")
.forEach(btn=>{


    btn.addEventListener("click",()=>{


        // start loader
        btn.classList.add("loading");


        setTimeout(()=>{


            btn.classList.remove("loading");


            btn.classList.toggle("active");


            btn.querySelector(".heart-icon").innerHTML =
            btn.classList.contains("active")
            ? "♥"
            : "♡";


        },700);


    });


});
// Property Section
const slider =
document.querySelector(".property-slider");
const nextBtn =
document.querySelector(".right-arrow");
const prevBtn =
document.querySelector(".left-arrow");
const slideAmount = 285;
nextBtn.addEventListener("click",()=>{
    slider.scrollBy({
        left: slideAmount,
        behavior:"smooth"
    });
    setTimeout(updateArrows,300);
});
prevBtn.addEventListener("click",()=>{
    slider.scrollBy({
        left: -slideAmount,
        behavior:"smooth"
    });
    setTimeout(updateArrows,300);
});
function updateArrows(){
    // show back button only after moving
    if(slider.scrollLeft > 10){
        prevBtn.style.display="flex";
    }
    else{

        prevBtn.style.display="none";

    }
    // hide next at end
    if(
        slider.scrollLeft + slider.clientWidth 
        >= slider.scrollWidth - 10
    ){
        nextBtn.style.display="none";
    }
    else{
        nextBtn.style.display="flex";
    }
}
slider.addEventListener("scroll",updateArrows);
updateArrows();


// Last Minute deals Section
document.querySelectorAll(".deal-card").forEach(card=>{


    const img =
    card.querySelector(".image-box img");


    const next =
    card.querySelector(".deal-next");


    const prev =
    card.querySelector(".deal-prev");



    const images=[

        "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=900",

        "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=900",

        "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=900"

    ];



    let index=0;



    function changeImage(newIndex){


        img.style.opacity="0";


        setTimeout(()=>{


            index=newIndex;


            img.src=images[index];


            img.onload=()=>{

                img.style.opacity="1";

            };


        },200);


    }




    next.addEventListener("click",()=>{


        let newIndex = index + 1;


        if(newIndex >= images.length){
            newIndex = 0;
        }


        changeImage(newIndex);


    });






    prev.addEventListener("click",()=>{


        let newIndex = index - 1;


        if(newIndex < 0){
            newIndex = images.length - 1;
        }


        changeImage(newIndex);


    });



});


// Exprience Section

const slides =
document.querySelectorAll(".luxury-slide");


const next =
document.querySelector(".next");


const prev =
document.querySelector(".prev");


const progress =
document.querySelector(".slider-progress span");



let active = 2;



function updateSlider(){


slides.forEach((slide,i)=>{


    let offset = i - active;



    if(offset > slides.length / 2){

        offset -= slides.length;

    }



    if(offset < -slides.length / 2){

        offset += slides.length;

    }





    const centerWidth = 800;
    const sideWidth = 420;
    const gap = 10;



    let move =
    (
        centerWidth / 2 +
        sideWidth / 2 +
        gap
    );




    slide.style.transform =
    `
    translateX(${offset * move}px)
    scale(${offset===0 ? 1 : .7})
    `;




    slide.style.zIndex =
    offset === 0 ? 5 : 1;




    slide.style.opacity =
    Math.abs(offset) <= 1 ? 1 : 0;




    // ADD ACTIVE CLASS
    if(offset === 0){

        slide.classList.add("active");

    }
    else{

        slide.classList.remove("active");

    }



});





progress.style.width =
((active + 1) / slides.length * 100) + "%";


}





next.onclick = ()=>{


active++;


if(active >= slides.length){

    active = 0;

}


updateSlider();


};





prev.onclick = ()=>{


active--;


if(active < 0){

    active = slides.length - 1;

}


updateSlider();


};




updateSlider();

