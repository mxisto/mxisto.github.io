// Simple script to change the banner image based on the month
function ChangeBanner() {
    const banner = document.getElementById('banner');
    const dataAtual = new Date();
    const mesAtual = dataAtual.getMonth();

    if (mesAtual === 11) {
        banner.src = 'images/activate-christmas.jpg';
    } else {
        banner.src = 'images/dino.jpg';
    }
}
window.onload = ChangeBanner;
