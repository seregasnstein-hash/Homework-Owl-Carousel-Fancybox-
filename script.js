$(function () {
    $(".owl-carousel").owlCarousel({
        items: 1,
        loop: true,
        nav: true,
        dots: true,
        navText: [
            '<img src="./image/arrow-left.svg" alt="">',
            '<img src="./image/arrow-right.svg" alt="">'
        ]
    });
});


Fancybox.bind("[data-fancybox]", {
    Thumbs: false
});