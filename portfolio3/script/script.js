$(document).ready(function(){
  var here = 0;
  var timer = 0;
  var subtimer = 0;
  var duration = 500;
  var $slideList = $('.main_banner_list > li');
  var slideLength = $slideList.length;

runSlide();
function runSlide(){
  timer= window.setInterval(function(){
    here++;
    if (here >= 6) here = 0;
    $('.bullet > li').removeClass('here')
    .eq(here).addClass('here');
    $('.main_banner_list').animate({marginLeft: '-1880px'}, duration, function(){
      $(this).find('li:first-child').appendTo(this);
      $(this).css('margin-left', '-940px');
    });
  }, 3500);
} // runSlide end

$('#play').on('click', function(){ /* play 버튼 일시정지 변경 */
  $(this).toggleClass('stop_run');
  if($(this).hasClass('stop_run')){
    clearInterval(timer);
    $(this).find('img').attr('src', 'images/stop.png');
  }else{
    $(this).find('img').attr('src', 'images/play.png');
    runSlide();
  }
});

$slideList.each(function (index){
  $(this).attr('data-index', index);
});

$('.bullet > li').each(function(index){
  $(this).on('click', function(){
   window.clearInterval(timer);
   for (var i=0; i < slideLength; i++){
     var $item = $('.main_banner_list > li:first-child');
     if ($item.attr('data-index') == index){
       break;
     }
     else{
       here++;
       if (here >= 6) here = 0;
       $item.appendTo('.main_banner_list');
     }
   }
   $('.bullet > li').removeClass('here')
   .eq(here).addClass('here');
   runSlide();
  });
});
//  메인 배너 END

runSub();
function runSub(){
  subtimer = window.setInterval(function(){
    $('.sub_banner_list').animate({marginLeft: '-880px'}, duration, function(){
      $(this).find('li:first-child').appendTo(this);
      $(this).css('margin-left', '-440px');
    });
  }, 3500); // setInterval end
} // runSlide end

$('#prev').on('click', function(){
  clearInterval(subtimer);
  $('.sub_banner_list').animate({marginLeft: '0'}, duration, function(){
    $(this).find('li:last-child').prependTo(this);
    $(this).css('margin-left', '-440px');
  });
  runSub();
}); // prev end

$('#next').on('click', function(){
  clearInterval(subtimer);
  $('.sub_banner_list').animate({marginLeft: '-880px'}, duration, function(){
    $(this).find('li:first-child').appendTo(this);
    $(this).css('margin-left', '-440px');
  });
  runSub();
}); // next end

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

$('.tab').find('li').on('click', function(){
  $('.tab').find('li').removeClass('on');
  $('.tab_text').removeClass('on');
  $('.plus').removeClass('on');
  $(this).addClass('on');
  $('.' + $(this).attr('data-tab')).addClass('on');
});

$('.tab_text').find('a').on('mouseenter', function(){
  $(this).find('.img_box > img').stop(true).animate({width:'355px'}, 300);// 이미지도 위로 올리고
}).on('mouseleave', function(){
  $(this).find('img').stop(true).animate({width:'335px'}, 200);// 이미지도 위로 올리고
});

$('.plus').on('mouseenter', function(){
  $(this).find('img:nth-child(2)').stop(true).animate({opacity:1
  }, 0);
  }).on('mouseleave', function(){
  $(this).find('img:nth-child(2)').stop(true).animate({opacity:0
  }, 0);
});

$('.best_wrap > figure').find('a').on('mouseenter', function(){
  $(this).find('.best_img_box > img').stop(true).animate({width:'210px'}, 300);// 이미지도 위로 올리고
}).on('mouseleave', function(){
  $(this).find('img').stop(true).animate({width:'200px'}, 200);// 이미지도 위로 올리고
});

$('.tab_text').find('a').on('mouseenter', function(){
  $(this).find('.img_box > img').stop(true).animate({width:'350px'}, 300);
}).on('mouseleave', function(){
  $(this).find('img').stop(true).animate({width:'335px'}, 200);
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
