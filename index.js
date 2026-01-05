








// =========================
// NAVBAR ANIMATION (GSAP)
// =========================
 
function page1Animation(){
  
var nav = document.querySelector("nav");
var navBottom = document.querySelector("#nav-bottom");
var allH5 = document.querySelectorAll(".nav-elem h5");
var allSpans = document.querySelectorAll(".nav-elem h5 span");
var bottomSpans = document.querySelectorAll(".bottom-div h5 span");

nav.addEventListener("mouseenter", function () {
  let tl = gsap.timeline();

  // Dropdown open
  tl.to("#nav-bottom", {
    height: "22vh",
    bottom: "-22vh",
    duration: 0.35,
    ease: "power2.out"
  });

  // Show h5 containers immediately
  tl.set(allH5, { display: "block" });

  // Top section spans slide in
  tl.to(allSpans, {
    y: 0,
    opacity: 1,
    stagger: 0.04,
    duration: 0.3,
    ease: "power3.out"
  }, "-=0.2");

  // Bottom section spans slide in
  tl.to(bottomSpans, {
    y: 0,
    opacity: 1,
    stagger: 0.04,
    duration: 0.3,
    ease: "power3.out"
  }, "-=0.2");
});


nav.addEventListener("mouseleave", function () {
  let tl = gsap.timeline();

  // Top spans hide
  tl.to(allSpans, {
    y: 25,
    opacity: 0,
    stagger: 0.03,
    duration: 0.2
  });

  // Bottom spans hide
  tl.to(bottomSpans, {
    y: 25,
    opacity: 0,
    stagger: 0.03,
    duration: 0.2
  }, "-=0.15");

  // Hide h5 (instant)
  tl.set(allH5, { display: "none" });

  // Dropdown close
  tl.to("#nav-bottom", {
    height: 0,
    bottom: "-100%",
    duration: 0.25,
    ease: "power2.in"
  });
});


}
page1Animation()

// //////////////



function page2Animation(){
  
 var rightElems = document.querySelectorAll(".right-elem");
 rightElems.forEach(function(elem){
  elem.addEventListener("mouseenter", ()=> {
   gsap.to( elem.childNodes[3],{
    opacity:1,
    scale:1
   })
  })

  elem.addEventListener("mouseleave", ()=> {
  gsap.to( elem.childNodes[3],{
    opacity:0,
    scale: 0
   })
  })

  elem.addEventListener("mousemove",function(dets){
gsap.to(elem.childNodes[3],{
  x:dets.x - elem.getBoundingClientRect().x-30,
  y:dets.y - elem.getBoundingClientRect().y-50,
})
  })

 })
}

page2Animation()

// //////////////////

function videoAnimation(){
    
var page3Centar = document.querySelector(".page3-centar")
var video = document.querySelector("#page3 video")

page3Centar.addEventListener("click" , function(){
    video.play()
    gsap.to(video,{
        transform:"scaleX(1) scaleY(1)" ,
        opacity:1,
        borderRadius: "0"
    })
})

video.addEventListener("click", () => {
    video.pause();
 gsap.to(video,{
        transform:"scaleX(0.7) scaleY(0)" ,
        opacity:0,
        borderRadius: "30px"
    })

})
}

videoAnimation();

// ///////////////



let sections = document.querySelectorAll(".sec-right");

sections.forEach((elem) => {
  const video = elem.querySelector("video");

  elem.addEventListener("mouseenter", () => {
    video.style.opacity = 1;
    video.play();
  });

  elem.addEventListener("mouseleave", () => {
    video.style.opacity = 0;
    video.pause();
    video.currentTime = 0;
  });
});



function page9Animations(){
    
gsap.to("#btm-9-part2 h4" ,{
    x:150,
    duration:1,
    stagger:{
        amount:-0.5
    },
    scrollTrigger:{
        trigger:"#btm-9-part2",
        scroller:"",
        // markers:true,
        start:"top 80%",
        top:"top -80%",
        scrub:true
    }
})

}
page9Animations()


gsap.to("#btm-9-part3 h4" ,{
    x:150,
    duration:1,
    stagger:{
        amount:-0.5
    },
    scrollTrigger:{
        trigger:"#btm-9-part3",
        scroller:"",
        // markers:true,
        start:"top 80%",
        top:"top -80%",
        scrub:true
    }
})

gsap.to("#btm-9-part4 h4" ,{
    x:150,
    duration:1,
    stagger:{
        amount:-0.5
    },
    scrollTrigger:{
        trigger:"#btm-9-part4",
        scroller:"body",
        // markers:true,
        start:"top 80%",
        top:"top -80%",
        scrub:true
    }
})

// /////////////

 const hamburger = document.getElementById("hamburger");
  const navMenu = document.getElementById("navMenu");

  hamburger.addEventListener("click", () => {
    navMenu.classList.toggle("active");
  });

  // //////////////


  gsap.from("#page1", {
    transform:"scaleX(0.7) scaleY(0)",
    opacity:0
  })

  var tl = gsap.timeline()
  tl.from("#page1",{
    transform:"scaleX(0.7) scaleY(0.2) transformY(80%)",
    borderRadius:"50px",
  
  })

  tl.from("#page1 h1 , #pagee p , #page1 div" , {
    opacity:0,
    stagger:0.2,
    duration:0.5,
    ease:"expo.out"
  })




  // ////////

    document.querySelectorAll(".card").forEach(card => {
    const video = card.querySelector("video");

    card.addEventListener("mouseenter", () => {
      video.play();
    });

    card.addEventListener("mouseleave", () => {
      video.pause();
      video.currentTime = 0;
    });
  });