 let currentCaja2 = 0; 
    const caja2Track = document.getElementById('caja2Track'); 
    const caja2Slides = document.querySelectorAll('.caja2-slide'); 
 
    function moveCaja2(direction) { 
      currentCaja2 += direction; 
      if (currentCaja2 < 0) currentCaja2 = caja2Slides.length - 1; 
      if (currentCaja2 >= caja2Slides.length) currentCaja2 = 0; 
      caja2Track.style.transform = `translateX(-${currentCaja2 * 100}%)`; 
    } 