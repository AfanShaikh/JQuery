$(function (){
    console.log('doc ready');
    const text = $('h1').text();

    $('#inputVal').keyup(function (){
        let value = $(this).val();
        $('h2').text(value);
    });
});