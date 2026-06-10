$(function (){
    const p = $('<p>Hello World</p>');
    $('body').append(p);

    $('p').before('<h1>Before</h1>');

    $('p').after('<h1>After</h1>');
});