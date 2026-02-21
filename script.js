function page4(){
  const scroll = new LocomotiveScroll({
  el: document.querySelector(".main"),
  smooth: true,
});
window.addEventListener("load", function () {
  scroll.update();
});



var fixed =document.querySelector('.fixed-image')
var elemc =document.querySelector('.elem-container')

elemc.addEventListener("mouseenter",function(){
  fixed.style.display='block'
})
elemc.addEventListener("mouseleave",function(){
  fixed.style.display='none'
})

   const elems= document.querySelectorAll('.elem')
   elems.forEach(function(e){
e.addEventListener("mouseenter",function(){
  var image=e.getAttribute('data-image')
  fixed.style.backgroundImage=`url(${image})`
})
   })

}
page4()


  function swiperanimation(){
      var swiper = new Swiper(".mySwiper", {
      slidesPerView: "auto",
      centeredSlides: true,
      spaceBetween: 100,
      
    });
  }
  swiperanimation()

 function load(){
  var loader= document.querySelector('.loader')
 setTimeout(function(){
loader.style.top='-100%'
 },4200)
 }
 load()