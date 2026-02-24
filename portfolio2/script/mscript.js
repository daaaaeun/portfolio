$(document).ready(function(){
  setInterval(function(){
    $('.m_slide_list').find('li:first-child').fadeOut(300, function(){
      $(this).appendTo('.m_slide_list');
      $(this).fadeIn(300);
    }); /* animate end */
  }, 3500); /* setInterval end */

  $('#m_menu_button').click(function(){
    $(this).toggleClass('open'); // toggleClass 안썼을때는 remove 씀 (수동과 자동의 차이)
    if($(this).hasClass('open')){
      $('.m_sub_menu_wrap').animate({right:'0'}, 200);
      $(this).find('img').attr('src','m_img/menu2.png')
      }else{
       $('.m_sub_menu_wrap').animate({
       right:'-290px'}, 200);
       $(this).find('img').attr('src','m_img/menu.png')
       }
   });

   $('.m_accordion_title').on('click', function(){ /* 아코디언 타이틀 클릭 시 서브 메뉴 나타남 */
     if($(this).is('.active') == true){
       $('.active').removeClass('active').next().slideUp(0);
     }else{
       $('.active').removeClass('active').next().slideUp(0);
       $(this).addClass('active').next().slideDown(0);
     }
   });
}); // document end
