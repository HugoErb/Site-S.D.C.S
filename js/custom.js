/* Préchargeur
-------------------------------------------*/
$(window).on('load', function () {
  $('.preloader').fadeOut(1000);
});


/* Surligne « Contact » en bas de page : la section est trop courte pour que
   le scrollspy de Bootstrap la détecte toujours
-------------------------------------------*/
$(window).on('load', function () {
  $(window).on('scroll', function () {
    var bottom = document.documentElement.scrollHeight - window.innerHeight;
    if ($(window).scrollTop() >= bottom - 2) {
      $('body').data('bs.scrollspy').activate('#contact');
    }
  });
});


$(function () {

  /* Navigation visible au défilement
  -----------------------------------------------*/
  function mainNav() {
    var visible = $(window).scrollTop() > 40;
    $('.sticky-navigation').stop().animate({
      opacity: visible ? 1 : 0,
      top: visible ? 0 : -75
    });
  }
  mainNav();
  $(window).on('scroll', mainNav);


  /* Ferme le menu mobile après un clic sur un lien
  -----------------------------------------------*/
  $('.navbar-collapse a').on('click', function () {
    $('.navbar-collapse').collapse('hide');
  });


  /* Défilement fluide vers les sections
  -----------------------------------------------*/
  $('.navbar-default a, #home a, #overview a').on('click', function (event) {
    event.preventDefault();
    $('html, body').stop().animate({
      scrollTop: $($(this).attr('href')).offset().top - 49
    }, 1000);
  });


  /* Diaporama de l'accueil
  -----------------------------------------------*/
  const imagePaths = [
    'images/home-bg-slider-img1-1920.webp',
    'images/home-bg-slider-img2-1920.webp',
    'images/home-bg-slider-img3-1920.webp'
  ];

  const imageAlts = [
    "Salle d'entraînement équipée pour les sports de combat",
    'Formation aux gestes de premiers secours sur un mannequin',
    'Participants à une séance de préparation physique'
  ];

  $('#home').on('backstretch.after', function (event, instance, index) {
    $(this).find('.backstretch img').attr('alt', imageAlts[index]);
  }).backstretch(imagePaths, {
    duration: 5000,
    fade: 750
  });


  /* Carrousel des citations
  -----------------------------------------------*/
  $('#owl-testimonial').owlCarousel({
    autoPlay: 6000,
    items: 1,
    itemsDesktop: [1199, 1],
    itemsDesktopSmall: [979, 1],
    itemsTablet: [768, 1],
    itemsTabletSmall: false,
    itemsMobile: [479, 1]
  });


  /* Animations à l'apparition
  -----------------------------------------------*/
  new WOW({ mobile: false, offset: 50 }).init();

});
