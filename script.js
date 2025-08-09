const symbolsContainer = document.querySelector('.falling-symbols');

function createSymbol() {
    const symbol = document.createElement('div');
    symbol.innerHTML =  ['🌹❤️']; // Rose emoji - can change to '❤️' if you want
    symbol.style.position = 'absolute';
    symbol.style.left = Math.random() * 100 + 'vw';
    symbol.style.animation = 'fall ' + (5 + Math.random() * 5) + 's linear';
    symbol.style.fontSize = Math.random() * 20 + 20 + 'px';
    symbolsContainer.appendChild(symbol);

    setTimeout(() => {
        symbol.remove();
    }, 10000);
}

setInterval(createSymbol, 300);

const style = document.createElement('style');
style.innerHTML = `
@keyframes fall {
    0% { transform: translateY(-10%); }
    100% { transform: translateY(110vh); }
}
`;
document.head.appendChild(style);
