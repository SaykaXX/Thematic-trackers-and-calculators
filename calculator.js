function calculate() {
    const capital = parseFloat(document.getElementById('capital')?.value);
    const rate = parseFloat(document.getElementById('rate')?.value);
    const years = parseFloat(document.getElementById('years')?.value);
    if (!isNaN(capital) && !isNaN(rate) && !isNaN(years)) {
        const result = capital * Math.pow(1 + rate / 100, years);
        document.getElementById('result').innerText = result.toFixed(2);
    }
}