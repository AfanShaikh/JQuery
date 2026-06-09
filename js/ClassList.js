$(function () {
    $('#add').click(function (){
        $('h3').addClass('active')
    });
    $('#remove').click(function (){
        $('h3').removeClass('active')
    });
    $('#toggle').click(function (){
        $('h3').toggleClass('active')
    });
    $('#has').click(function (){
        console.log($('h3').hasClass('active'));
    });
});