$(document).ready(function(){
  var here = 0;
  var timer = 0;
  var subtimer = 0;
  var duration = 300;

$('.gnb > li:first-child').on('click', function(){
  $('.sub_wrap1').fadeIn(100);
});
$('.sub_wrap1').on('mouseleave', function(){
  $(this).fadeOut(100);
});
$('.gnb > li:nth-child(2)').on('click', function(){
  $('.sub_wrap2').fadeIn(100);
});
$('.sub_wrap2').on('mouseleave', function(){
  $(this).fadeOut(100);
});
$('.gnb > li:nth-child(3)').on('click', function(){
  $('.sub_wrap3').fadeIn(100);
});
$('.sub_wrap3').on('mouseleave', function(){
  $(this).fadeOut(100);
});
$('.gnb > li:nth-child(4)').on('click', function(){
  $('.sub_wrap4').fadeIn(100);
});
$('.sub_wrap4').on('mouseleave', function(){
  $(this).fadeOut(100);
});
$('.gnb > li:last-child').on('click', function(){
  $('.sub_wrap5').fadeIn(100);
});
$('.sub_wrap5').on('mouseleave', function(){
  $(this).fadeOut(100);
});

$('.gnb > li').on('mouseenter', function(){
  $('.sub_wrap').fadeOut(100);
});

$('.accordion_tilie').on('click', function(){
  if($(this).is('.active') == true){
    $('.active').removeClass('active').next().slideUp(0);
  }else{
    $('.active').removeClass('active').next().slideUp(0);
    $(this).addClass('active').next().slideDown(0);
  }
});

$('.accordion_tilie').on('mouseenter', function(){
  $(this).find('img:nth-child(2)').stop(true).animate({opacity:1
  }, 0);
  }).on('mouseleave', function(){
  $(this).find('img:nth-child(2)').stop(true).animate({opacity:0
  }, 0);
});

$('#go1').on('click', function(){
  $('.go_list1').fadeIn(100);
});
$('.go_list1').on('mouseleave', function(){
  $(this).fadeOut(100);
});

$('#go2').on('click', function(){
  $('.go_list2').fadeIn(100);
});
$('.go_list2').on('mouseleave', function(){
  $(this).fadeOut(100);
});

$('#go3').on('click', function(){
  $('.go_list3').fadeIn(100);
});
$('.go_list3').on('mouseleave', function(){
  $(this).fadeOut(100);
});

}); // document end
