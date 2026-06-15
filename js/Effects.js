    // FadeIn And FadeOut
    
    $(function(){
            $(".box_1").mouseenter(function(){
                $(".Para_1").fadeIn(1000);
            });
            $(".box_1").mouseleave(function(){
                $(".Para_1").fadeOut(1000);
            });
    }); 

    // FadeTo

    $(function(){
            $(".box_2").mouseenter(function(){
                $(".Para_2").fadeTo(1000,0);
            });
            $(".box_2").mouseleave(function(){
                $(".Para_2").fadeTo(1000,1);
            });
    }); 

    // FadeToggle

   $(function(){
            $(".box_3").mouseenter(function(){
                $(".Para_3").fadeToggle(1000);
            });
            $(".box_3").mouseleave(function(){
                $(".Para_3").fadeToggle(1000);
            });
    }); 

// SlideUp And SlideDown

    $(function(){
            $(".box_4").mouseenter(function(){
                $(".Para_4").slideUp(1000);
            });
            $(".box_4").mouseleave(function(){
                $(".Para_4").slideDown(1000);
            });
    });