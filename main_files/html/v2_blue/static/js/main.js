/*
-----------------------------------------------
Theme: Circle Studio - Portfolio Landing HTML Template
Version 1.0
Author: EXSYthemes
-----------------------------------------------
// ========== TABLE OF CONTENTS ============ //
	1. PRELOADER
	2. SINGLEPAGENAV
	3. FIXED HEADER
	4. MOBILE MENU
	5. CAROUSEL SLICK
	6. GALLERY LIGHTBOX
	7. COUNTER
	8. ANIMATE
	9. GOOGLE MAPS
	10. PARALLAX BIG SLIDER
	11. TO TOP BUTTON
-----------------------------------------------*/

$(document).on('ready', function() {
	"use strict";
	
	/* 1. Preloader */
	$(window).on('load', function() { 
	   $('.status').fadeOut();
	   $('.preloader').delay(350).fadeOut('slow'); 
	}); 
	/* END 1. Preloader */

	/* 2. SinglePageNav */
	var navInneer = $(".h-nav");
    navInneer.singlePageNav({
        updateHash: false,
        filter: ":not(.external)",
        offset: 50,
        speed: 1000,
        currentClass: "current",
        easing: "swing"
    });
	/* END 2. SinglePageNav */

    /* 3. Fixed Header */
    $(window).scroll(function() {
        var top = $(document).scrollTop();
        var header__outer = $(".header__outer");
        if (top > 1) {
            $(header__outer).addClass('fixed');
        } else {
            $(header__outer).removeClass('fixed');
        }
    });
    /* 3. END Fixed Header */

    /* 4. Mobile Menu */
    var menu_mob = $(".menu-mob");
    $('#menu-btn-open').on('click', function (e) {
        e.preventDefault();
        $(menu_mob).addClass('open');
    });
    $('#menu-btn-close').on('click', function (e) {
        e.preventDefault();
        $(menu_mob).removeClass('open');
    });
    /* 4. END Mobile Menu */
    
    /* 5. Carousel Slick */
    var slider_header = $('.slider-1');
    var slider_reviews = $('.slider-3');

    slider_header.slick({
        dots: true,
        infinite: true,
        speed: 500,
        cssEase: 'ease',
        arrows: false
    });
    $('.slider-head .arrow-left').on('click', function(){
        slider_header.slick('slickPrev');
    });
    $('.slider-head .arrow-right').on('click', function(){
        slider_header.slick('slickNext');
    });
    /* * * */
    slider_reviews.slick({
        dots: true,
        infinite: true,
        speed: 500,
        cssEase: 'ease',
        arrows: false,
        vertical: true
    });
    $('.comments__container .arrow-left').on('click', function(){
        slider_reviews.slick('slickPrev');
    });
    $('.comments__container .arrow-right').on('click', function(){
        slider_reviews.slick('slickNext');
    });
    /* 5. END Carousel Slick */
    
    /* 6. Gallery Lightbox */
    $(".briefcase a").simpleLightbox(); 
    /* 6. END Gallery Lightbox */  

    /* 7. Counter */
    $('#counter').viewportChecker({
        classToAdd: 'visible__animated',
        offset: 100
    });
    $('.animate-laod').viewportChecker({
        classToAdd: 'cssload-ball',
        offset: 100
    });
    $('.counter').counterUp({
        delay: 10,
        time: 2000
    });
    /* 7. END Counter */

    /* 8. Animate */
        new WOW().init();
    /* 8. END Animate */

    /* 9. Google Maps */
    function initMap() {
        var centerLatLng = new google.maps.LatLng(46.463943, 30.745040);
        var mapOptions = {
            center: centerLatLng, 
            zoom: 16,   
            scrollwheel: false,
            styles: [{    
                "featureType": "water",
                "elementType": "geometry.fill",
                "stylers": [{
                    "color": "#d3d3d3"
                }]
            },
                {
                    "featureType": "transit",
                    "stylers": [{
                        "color": "#808080"
                    },
                        {
                            "visibility": "off"
                        }
                    ]
                },
                {
                    "featureType": "road.highway",
                    "elementType": "geometry.stroke",
                    "stylers": [{
                        "visibility": "on"
                    },
                        {
                            "color": "#b3b3b3"
                        }
                    ]
                },
                {
                    "featureType": "road.highway",
                    "elementType": "geometry.fill",
                    "stylers": [{
                        "color": "#ffffff"
                    }]
                },
                {
                    "featureType": "road.local",
                    "elementType": "geometry.fill",
                    "stylers": [{
                        "visibility": "on"
                    },
                        {
                            "color": "#ffffff"
                        },
                        {
                            "weight": 1.8
                        }
                    ]
                },
                {
                    "featureType": "road.local",
                    "elementType": "geometry.stroke",
                    "stylers": [{
                        "color": "#d7d7d7"
                    }]
                },
                {
                    "featureType": "poi",
                    "elementType": "geometry.fill",
                    "stylers": [{
                        "visibility": "on"
                    },
                        {
                            "color": "#ebebeb"
                        }
                    ]
                },
                {
                    "featureType": "administrative",
                    "elementType": "geometry",
                    "stylers": [{
                        "color": "#a7a7a7"
                    }]
                },
                {
                    "featureType": "road.arterial",
                    "elementType": "geometry.fill",
                    "stylers": [{
                        "color": "#ffffff"
                    }]
                },
                {
                    "featureType": "road.arterial",
                    "elementType": "geometry.fill",
                    "stylers": [{
                        "color": "#ffffff"
                    }]
                },
                {
                    "featureType": "landscape",
                    "elementType": "geometry.fill",
                    "stylers": [{
                        "visibility": "on"
                    },
                        {
                            "color": "#efefef"
                        }
                    ]
                },
                {
                    "featureType": "road",
                    "elementType": "labels.text.fill",
                    "stylers": [{
                        "color": "#696969"
                    }]
                },
                {
                    "featureType": "administrative",
                    "elementType": "labels.text.fill",
                    "stylers": [{
                        "visibility": "on"
                    },
                        {
                            "color": "#737373"
                        }
                    ]
                },
                {
                    "featureType": "poi",
                    "elementType": "labels.icon",
                    "stylers": [{
                        "visibility": "off"
                    }]
                },
                {
                    "featureType": "poi",
                    "elementType": "labels",
                    "stylers": [{
                        "visibility": "off"
                    }]
                },
                {
                    "featureType": "road.arterial",
                    "elementType": "geometry.stroke",
                    "stylers": [{
                        "color": "#d6d6d6"
                    }]
                },
                {
                    "featureType": "road",
                    "elementType": "labels.icon",
                    "stylers": [{
                        "visibility": "off"
                    }]
                },
                {},
                {
                    "featureType": "poi",
                    "elementType": "geometry.fill",
                    "stylers": [{
                        "color": "#dadada"
                    }]
                }
            ]
        };
        var map = new google.maps.Map(document.getElementById("map"), mapOptions);
        var marker = new google.maps.Marker({
            position: centerLatLng,               
            map: map,                             
            icon: "static/image/general/map-marker.png" 
        });
    }
    google.maps.event.addDomListener(window, "load", initMap);
    /* 9. END Google Maps */
    
    /* 10. Parallax Big Slider */
	var tops, move;
	ScrollMenu();
	$(window).on('scroll load ready', ScrollMenu);
	function ScrollMenu(){ 
		tops = $(document).scrollTop();
		move = tops/2;
		$(".slider-1__item img").css({
			top:move
		});
	}
    /* 10. END Parallax Big Slider */
    
    /* 11. To Top Button */
	var back_to_top = $('#goTop');
    if (back_to_top.length) {
        var scrollTrigger = 100, // px
            backToTop = function() {
                var scrollTop = $(window).scrollTop();
                if (scrollTop > scrollTrigger) {
                    back_to_top.addClass('show');
                } else {
                    back_to_top.removeClass('show');
                }
            };
        $(window).on('scroll', function() {
            backToTop();
        });
        back_to_top.on('click', function(e) {
            e.preventDefault();
            $('html,body').animate({
                scrollTop: 0
            }, 700);
        });
    };
    /* 11. END To Top Button */
});