function scrollTo(section){
    $('#menu-trigger').prop('checked',false)
    $('html,body').animate({scrollTop: $("#"+section).offset().top},'slow')
}

$(function(){
    $("nav .link").click(function() {
        scrollTo($(this).data('section'))
    })
})