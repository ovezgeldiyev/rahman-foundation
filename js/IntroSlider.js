$(function () {
  $(".intro__inner-slider").slick({
    infinite: true,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: true,
    fade: true,
    speed: 600,
    responsive: [
      {
        breakpoint: 931,
        settings: {
          arrows: false,
          dots: true,
        },
      },
    ],
  });
});
