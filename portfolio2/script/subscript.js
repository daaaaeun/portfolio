$(document).ready(function(){
  $('.menu').on('mouseenter', function(){
    $('.sub_wrap').fadeIn(100)
  });
  $('.menu_wrap').on('mouseleave', function(){
    $('.sub_wrap').fadeOut(100)
  });
  $('#close').on('click', function(){
    $('#pop_wrap').fadeOut(100)
  });
}); // document end
