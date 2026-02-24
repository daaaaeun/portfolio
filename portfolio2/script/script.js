$(document).ready(function(){
  var here = 0;
  var duration = 300; /* 시간은 추후 수정을 위해서 변수 사용 */
  var timer = 0; /* 0을 넣는건 변수 초기화 */
  var $slideList = $('.banner_list > li');
  var slideLength = $slideList.length;

  $('.menu').on('mouseenter', function(){
    $('.sub_wrap').fadeIn(100)
  });
  $('.menu_wrap').on('mouseleave', function(){
    $('.sub_wrap').fadeOut(100)
  });
  $('#close').on('click', function(){
    $('#pop_wrap').fadeOut(100)
  });

  $slideList.each(function(index){ /* each 대체해라 index를  */
    $(this).attr('data-index', index); /* slideList의 index (숫자를 받아와서) -> data-index ('몇번째'라는 문자로 인식을 해줌) */
  }); // slideList end

  $('.bullet > li').each(function(index){ /* bullet 안의 li each 대체해라 index를 */
    $(this).on('click', function(){ /* 일단 배너가 돌아가는 도중에 내가 불릿을 눌러도 오류가 나지 않게끔 멈추게 만들어야함, (슬라이드 멈추기-슬라이드 이동-슬라이드 재시작) */
      window.clearInterval(timer); /* 슬라이드 멈추기: 작업창에서 슬라이드를 멈춰라 (여기서 window는 생략 가능) */
      /* 일단 컴퓨터한테 불릿의 개수를 알려줘야함 (4보다 크면 다시 돌아가라고) 반복문으로 작업 */
      for (var i=0; i < slideLength; i++) { /* i는 0부터 시작, i < slideLength -> i는 slideLength의 개수보다 작아야하며, i++ -> i는 1씩 증가, 변수는 위에다 적어도 상관없음 */
        var $item = $('.banner_list > li:nth-child(1)');  /* 슬라이드 이동 */
          if ($item.attr('data-index') == index){ /* 위에 $('.bullet > li').each(function(index)를 클릭했을때 */
            break; /* 아무것도 동작하지 않고 끝남 */
          }else{
            here++; /* here을 1씩 증가 */
              if (here >= 5) here = 0; /* 5보다 크면 0으로 돌아가게 해주세요, else 동작이 없으면 {} 생략하고 그냥 적어줌 */
              $item.appendTo('.banner_list'); /* 배너 안의 li 첫번째 요소를 뒤에다 붙여라 */
          }
      } // 슬라이드 이동 end
      $('.bullet > li').removeClass('here')
       .eq(here).addClass('here'); /* eq가 nth-child처럼 쓸 수 있는것 */
       /* runSlide(); 슬라이드 재시작은 일시정지 버튼을 따로 만들었을 경우만 적고, 전체 mouseenter 효과를 사용한 경우는 생략 */
    }); // bullet > li click end
  }); // bullet > li end

  runSlide(); /* 동작을 실행하라는 의미 */
  function runSlide(){ // runSlide라고 하는걸 진행 시켜 라는 이름 지칭 (임의로 이름을 준 것)
    timer = window.setInterval(function(){
      here++; /* here을 1씩 증가, 위에서 적어준 내용을 배너에 똑같이 줘야 배너가 움직일때 불릿 색깔도 변하게 됨 */
        if (here >= 5) here = 0; /* 5보다 크면 0으로 돌아가게 해주세요, else 동작이 없으면 {} 생략하고 그냥 적어줌 */
        $('.bullet > li').removeClass('here').eq(here).addClass('here'); /* eq가 nth-child처럼 쓸 수 있는것 */
      $('.banner_list').animate({marginLeft:'-3840px'}
      , duration, function(){
      $(this).find('li:first-child').appendTo(this);
      $(this).css('margin-left','-1920px');
    }) // banner animate end
    }, 4000);
  } // function runSlide end

  $('.bullet').on('mouseenter', function(){
    clearInterval(timer);
  }).on('mouseleave', function(){
    runSlide();
  }); // bullet에 mouseenter, mouseleave 시 슬라이드 정지 및 동작

  $('.right_con').on('click', function(){
    $('.on').removeClass('on');
    $('.left_con').removeClass('on');
    $(this).addClass('on');
    $('.'+$(this).attr('data-con')).addClass('on');
  }); // right_con을 click 시 on 값 변경

}); // document end
