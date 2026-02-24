$(document).ready(function() {
  
        var windowHeight = $(window).height();  /* 한번 스크롤 할 때 얼마나 스크롤 할 것인지? (window 작업창의 높이값만큼 이동) */
        var page = 1; /* 현재 페이지의 번호 */
        var scrollHeight = 0; /* 스크롤 시킬 위치의 Y축 좌표, 즉 위치 값 (위로 올릴건지 아래로 내릴건지). $(window).height()의 위치 */
        var pageCount = $('.page').length;  /* 전체 페이지의 수 (페이지의 개수를 lenght자리에 적어도 되지만 이렇게 지정해야 컴퓨터가 자동으로 계산해줌) */
        var animated = false;  /* 플래그 변수: 현재 스크롤 중인지 아닌지 상태를 저장, 안움직이고 있으니까 false, 움직이고 있으면 ture로 바꿔줌 */

          /* 내꺼 페이지가 몇장인지 알려줘야하고, 마우스 휠을 내릴때마다 얼마씩 내려가는지 크기도 지정, 맨 첫 페이지 상태와 마지막 페이지 상태에서는 더 위로, 더 밑으로 내려가지 않게 지정,
             스크롤을 움직이는중에 불릿을 누르면 스크롤이 움직이고 있을때 움직임을 멈추고 이동하고 불릿으로 넘겨주게 해야함
             => 내 페이지 위치를 확인해야함 */

        // 마우스 휠 동작 시 기본으로 적어줘야하는 시작 부분
        $('body').on('mousewheel DOMMouseScroll', function (e) { /* <body> 태그를 부른거기 때문에 html, body로 적어줘도 무관, e를 넣은건 변수를 사용하기 위해 이름 지정 */
          e.preventDefault(); /* 기존에 동작을 막아라 (잠깐 멈춰서 확인하는 작업을 실행), 여기에 알파벳 e는 function의 (e)를 뜻함 */
          if (animated == true ){ return }; /* 지금 스크롤 중이면 동작을 안한다는 의미 */
          var event = e.originalEvent; /* 스크롤 중이 아니라면 원래 동작을 도와주겠다는 뜻 */

          var delta = 0; /* 마우스 휠을 의미 */
          if (event.detail)
              {delta = event.detail;} /* 마우스 휠 동작을 시행시키고, 정지시키는 */
          else
              {delta = event.wheelDelta;} /* 참, 거짓값이 한줄안 경우 {} 생략 가능 */
          // 마우스 휠 동작 시 여기까지는 기본으로 써줘야함

          if (delta < 0) { /* 마우스 휠을 밑으로 내렸을때 */
            if(page == pageCount){ /* (마지막 페이지일때) 멈추고, pageCount (전체 페이지 수)를 page에 대입했을때 마지막 페이지라면 */
              return; /* 끝 (아래로 더이상 내려가지 않게 적어줌) */
            }else { /* 한장씩 밑으로 내려가게 */
              page++; /* 페이지를 1씩 증가 */
            }
          }else { /* 마우스 휠을 위로 올렸을때 */
            if(page == 1){ /* (첫번째 페이지) */
              return; /* 끝 (위로 더이상 내려가지 않게 적어줌) */
            }else{ /* 첫번째 페이지가 아니면 */
              page--; /* 페이지 1씩 감소 (3번째 페이지가 2번째 페이지로) */
            }
          }

          // 화면에 보이게하는 작업
          scrollHeight = windowHeight * (page - 1); /* 스크롤 위치 값 = 내꺼 작업창의 높이 * 페이지 - 1 (페이지가 1부터 시작이니까, 시작점을 0%로 만들기 위해서) */
          $('#toc > li > a').removeClass('here'); /* here 뺏기 */
          $('.menu > li > a').removeClass('here'); /* here 뺏기 */
          $('#toc > li').eq(page-1).find('a').addClass('here'); /* 내가 선택한 a태그에 here 주기, eq는 0부터 시작하는데 우린 page에 1값을 줬으니 page-1을 적어줌 */
          $('.menu > li').eq(page-1).find('a').addClass('here'); /* 내가 선택한 a태그에 here 주기, eq는 0부터 시작하는데 우린 page에 1값을 줬으니 page-1을 적어줌 */
          animated = true; /* animaated를 움직이겠다 */
          $('html, body').animate({
            scrollTop:scrollHeight
          }, 600, function(){
            /* 페이지 전체를 묶고있는 애를 불러옴, ('body')라고 적어도 무관, scrollTop: 위로 얼만큼 이동할건지 위에서 지정했기 때문에 scrollHeight를 적어줌,
               동작 후 멈춰야하기 때문에 그 뒤에 function으로 이여쓰기 */
          animated = false; /* 위에 animate 작업이 끝나면 animated를 멈출거다 */
          });
        }); // html, body mousewheel function end

        // 메뉴 이동
        $('.menu > li > a').on('click', function(){
          if(animated) return false; /* 만약에 현재 페이지가 이동중인지 확인하고 animated가 움직이고 있으면 정지 시켜줘라 */
          var targetId = $(this).attr('href'); /* 내가 클릭한거니까 this, 이동할 요소의 위치를 구한다 (각각 a태그의 href값을 targetId의 값에 대입 시켜라, href 자체는 연결의 의미일뿐- 불러오는게 아님) */
          var offset = $(targetId).offset(); /* 내가 클릭한 불릿이 가지고있는 위치의 거리값을 가져옴, 부드러운 스크롤로 이동한다 (href로 불릿을 연결한것 뿐이지 내가 부른건 #page의 배너임), ''로 하게되면 문자로 이해하기 때문에 '' 안씀 */
          animated = true;
          $('html, body').animate({ /* 페이지를 움직일건데 */
            scrollTop:offset.top /* offset의 top값을 가져와라, offset은 상하좌우 다 되기 때문에 정확하게 지칭 */
          }, 500 , function(){ /* 위에서는 300을 쓰고, 아래는 500을 주는 이유는 이동 시간을 조금 더 준것뿐임 (거리값이 길면 후후루룩 지나가기 때문에 시간을 더 길게 잡아야함) */
            animated = false; /* 동작 끝 */
          });
          // here 뺏어서 내가 선택한 a태그에 here 다시 주기

          page = parseInt(targetId.substr(-1)); /* 페이지와 here 연결, parseInt 숫자로 바꾸는 태그 (page 사라지고 4라는 숫자만 남음), substr 문자를 가지고오는거 -1이면 오른쪽의 숫자 1개만 가져옴 (앞에 한글자를 가지고 올거면 그냥 1, 뒤에 한글자를 가지고 올거면 -1) */

          $('.here').removeClass('here'); /* here 뺏기 */
          $('#toc > li > a').removeClass('here');
          $('.menu > li').eq(page-1).find('a').addClass('here'); /* 내가 선택한 a태그에 here 주기 */
          $('#toc > li').eq(page-1).find('a').addClass('here');
          animated = true;
        }); /* '#page3' 이라는 문자를 가져왔기 때문에 위에서 가져온 3이라는 숫자를 숫자 3으로 변경해줌 */
        // 메뉴 이동 끝

        /* 스크롤을 올렸다가 내릴때마다 here 값도 줬다 뺏었다 해야됨 */

      // 블릿 이동
      $('#toc > li > a').on('click', function(){
        if(animated) return false; /* 만약에 현재 페이지가 이동중인지 확인하고 animated가 움직이고 있으면 정지 시켜줘라 */
        var targetId = $(this).attr('href'); /* 내가 클릭한거니까 this, 이동할 요소의 위치를 구한다 (각각 a태그의 href값을 targetId의 값에 대입 시켜라, href 자체는 연결의 의미일뿐- 불러오는게 아님) */
        var offset = $(targetId).offset(); /* 내가 클릭한 불릿이 가지고있는 위치의 거리값을 가져옴, 부드러운 스크롤로 이동한다 (href로 불릿을 연결한것 뿐이지 내가 부른건 #page의 배너임), ''로 하게되면 문자로 이해하기 때문에 '' 안씀 */
        animated = true;
        $('html, body').animate({ /* 페이지를 움직일건데 */
          scrollTop:offset.top /* offset의 top값을 가져와라, offset은 상하좌우 다 되기 때문에 정확하게 지칭 */
        }, 500 , function(){ /* 위에서는 300을 쓰고, 아래는 500을 주는 이유는 이동 시간을 조금 더 준것뿐임 (거리값이 길면 후후루룩 지나가기 때문에 시간을 더 길게 잡아야함) */
          animated = false; /* 동작 끝 */
        });
        // here 뺏어서 내가 선택한 a태그에 here 다시 주기

        page = parseInt(targetId.substr(-1)); /* 페이지와 here 연결, parseInt 숫자로 바꾸는 태그 (page 사라지고 4라는 숫자만 남음), substr 문자를 가지고오는거 -1이면 오른쪽의 숫자 1개만 가져옴 (앞에 한글자를 가지고 올거면 그냥 1, 뒤에 한글자를 가지고 올거면 -1) */

        $('.here').removeClass('here'); /* here 뺏기 */
        $('.menu > li > a').removeClass('here');
        $('#toc > li').eq(page-1).find('a').addClass('here'); /* 내가 선택한 a태그에 here 주기 */
        $('.menu > li').eq(page-1).find('a').addClass('here');
      }); /* '#page3' 이라는 문자를 가져왔기 때문에 위에서 가져온 3이라는 숫자를 숫자 3으로 변경해줌 */
      // 블릿 이동 끝

      $('.web_view').on('mouseenter', function () {
        const $img = $(this).find('img');

        if (!$img[0].complete) return;

        const viewH = $(this).height();
        const imgH = $img[0].naturalHeight * ($(this).width() / $img[0].naturalWidth);

        if (imgH <= viewH) return;

        const move = imgH - viewH;

        $img.css({
          transition: `transform ${move * 3}ms linear`,
          transform: `translateY(-${move}px)`
        });
      });

      $('.web_view').on('mouseleave', function () {
        const $img = $(this).find('img');
        $img[0].offsetHeight;

        $img.css({
          transition: 'transform 600ms ease-out',
          transform: 'translateY(0)'
        });
      });

       $('.web_tab li').on('click', function () {

      // active 처리
      $('.web_tab li').removeClass('active');
      $(this).addClass('active');

      // 데이터 가져오기
      let imgSrc = $(this).data('img');
      let link = $(this).data('link');

      // 이미지 + 링크 변경
      $('#webImg').attr('src', imgSrc);
      $('#webLink').attr('href', link);
    });
          $('#page1').ready(function(){
          snowFall.snow(page1, {image : "img/flower.png", minSize: 8, maxSize:20, flakeCount:25, minSpeed:0.5, maxSpeed:1});
        });

        $('#page2').ready(function(){
        snowFall.snow(page2, {image : "img/flower.png", minSize: 8, maxSize:20, flakeCount:8, minSpeed:0.5, maxSpeed:1});
    });

        window.onload = function() {
        Sticker.init('.sticker');
        }
      }); // document end

      /* page++; 1씩 증가, page--; 1씩 감소 (page ++; 띄어쓰기 하지 않도록 주의 할 것) */
