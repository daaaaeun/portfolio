$(document).ready(function(){
setInterval(function(){
  $('.slidebanner li:first-child')
    .fadeOut(300)
    .next()
    .fadeIn(300)
    .end()
    .appendTo('.slidebanner');
}, 4000);
      }); // document end
