$(document).ready(function(){
$('.gnb').on('mouseenter', function(){
  $('.sub').fadeIn(100)
});
$('.sub').on('mouseleave', function(){
  $('.sub').fadeOut(100)
});
}); // document end
