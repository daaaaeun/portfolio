$(document).ready(function(){
  $('.gnb').on('mouseenter', function(){
    $('.sub').fadeIn(100)
  }); // 메뉴 내려오는 동작
  $('.sub').on('mouseleave', function(){
    $('.sub').fadeOut(100)
  }); // 메뉴 올라가는 동작

  // ------------------------------------------------------------ 메뉴바 동작

  var here = 0;
  var duration = 300; /* 시간은 추후 수정을 위해서 변수 사용 */
  var timer = 0; /* 0을 넣는건 변수 초기화 */
  var $slideList = $('.banner > li'); /* banner 안의 li */
  var slideLength = $slideList.length; /* $slideList의 길이를 나타내라 */

  $slideList.each(function(index){ /* each 대체해라 index를  */
    $(this).attr('data-index', index); /* slideList의 index (숫자를 받아와서) -> data-index ('몇번째'라는 문자로 인식을 해줌) */
  }); // slideList end

  runSlide();
  $('.bullet > li').each(function(index){ /* bullet 안의 li each 대체해라 index를 */
    $(this).on('click', function(){ /* 일단 배너가 돌아가는 도중에 내가 불릿을 눌러도 오류가 나지 않게끔 멈추게 만들어야함, (슬라이드 멈추기-슬라이드 이동-슬라이드 재시작) */
      window.clearInterval(timer); /* 슬라이드 멈추기: 작업창에서 슬라이드를 멈춰라 (여기서 window는 생략 가능) */
      /* 일단 컴퓨터한테 불릿의 개수를 알려줘야함 (4보다 크면 다시 돌아가라고) 반복문으로 작업 */
      for (var i = 0; i < slideLength; i++) { /* i는 0부터 시작, i < slideLength -> i는 slideLength의 개수보다 작아야하며, i++ -> i는 1씩 증가, 변수는 위에다 적어도 상관없음 */
        var $item = $('.banner > li:first-child');  /* 슬라이드 이동 */
          if ($item.attr('data-index') == index){ /* 위에 $('.bullet > li').each(function(index)를 클릭했을때 */
            break; /* 아무것도 동작하지 않고 끝남 */
          }else{
            here++; /* here을 1씩 증가 */
              if (here >= 4) here = 0; /* 4보다 크면 0으로 돌아가게 해주세요, else 동작이 없으면 {} 생략하고 그냥 적어줌 */
              $item.appendTo('.banner'); /* 배너 안의 li 첫번째 요소를 뒤에다 붙여라 */
          }
      } // 슬라이드 이동 end
      $('.bullet > li').removeClass('here')
       .eq(here).addClass('here'); /* eq가 nth-child처럼 쓸 수 있는것 */
       /* runSlide(); 슬라이드 재시작은 일시정지 버튼을 따로 만들었을 경우만 적고, 전체 mouseenter 효과를 사용한 경우는 생략 */
    }); // bullet > li click end
  }); // bullet > li end

  $('#prev1').on('click', function(){
    window.clearInterval(timer);
    slideRight();
  }); // prev1 end

  $('#next1').on('click', function(){
    window.clearInterval(timer);
    slideLeft();
  }); // next1 end

  function runSlide(){
    timer = window.setInterval(slideLeft, 3000);
  }

  function slideLeft(){
      here++; /* here을 1씩 증가, 위에서 적어준 내용을 배너에 똑같이 줘야 배너가 움직일때 불릿 색깔도 변하게 됨 */
        if (here > slideLength -1) here = 0; /* slideLength -1 보다 크면 0으로 돌아가게 해주세요, else 동작이 없으면 {} 생략하고 그냥 적어줌 */
        $('.bullet > li').removeClass('here').eq(here).addClass('here'); /* eq가 nth-child처럼 쓸 수 있는것 */
      $('.banner').animate({marginLeft:'-2400px'}
      , duration, function(){
      $(this).find('li:first-child').appendTo(this);
      $(this).css('margin-left','-1200px');
    }) // banner animate end
  } // function runSlide end

  function slideRight(){
      here--; /* here을 1씩 증가, 위에서 적어준 내용을 배너에 똑같이 줘야 배너가 움직일때 불릿 색깔도 변하게 됨 */
        if (here < 0) here = slideLength-1; /* here 0 보다 크면 slideLength -1 으로 돌아가게 해주세요, else 동작이 없으면 {} 생략하고 그냥 적어줌 */
        $('.bullet > li').removeClass('here').eq(here).addClass('here'); /* eq가 nth-child처럼 쓸 수 있는것 */
      $('.banner').animate({marginLeft:'0px'}
      , duration, function(){
      $(this).find('li:last-child').prependTo(this);
      $(this).css('margin-left','-1200px');
    }) // banner animate end
  } // function runSlide end

  $('#banner_wrap').on('mouseover', function(){
    window.clearInterval(timer);
  }).on('mouseleave', function(){
    runSlide();
  }); // banner clearInterval end

  // ------------------------------------------------------------ 롤링배너

  $('#prev2').on('click', function(){
    $('.tcon_wrap').animate({marginLeft:'-276px'}
    , 0, function(){
    $(this).find('a:last-child').prependTo(this);
    $(this).css('marginLeft','0');
  }) // banner animate end
  }); // prev1 end

  $('#next2').on('click', function(){
    $('.tcon_wrap').animate({marginLeft:'-276px'}  // 2개의 크기만큼 이동
    , 0, function(){
    $(this).find('a:first-child').appendTo(this);
    $(this).css('marginLeft','0');
  }) // banner animate end
  }); // next1 end
  }); // document end
