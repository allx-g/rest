// Make the scroll arrow disappear after scrolling
window.onscroll = function() {
    var arrow = document.querySelector('.scroll-arrow');
    if (document.body.scrollTop > 50 || document.documentElement.scrollTop > 50) {
        arrow.style.opacity = "0";
        arrow.style.transition = "opacity 0.5s";
    } else {
        arrow.style.opacity = "1";
    }
};