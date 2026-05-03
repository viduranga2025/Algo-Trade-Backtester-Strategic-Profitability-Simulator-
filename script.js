const Backtester = {
    currentStrategy: 'Scalping',

    // Navigation Action: Run Strategy Test
    run(strategyName, element) {
        this.currentStrategy = strategyName;
        
        // UI Updates
        document.querySelectorAll('.nav-item').forEach(i => i.classList.remove('active'));
        element.classList.add('active');
        document.getElementById('strategy-display').innerText = `Strategy: ${strategyName}`;

        this.generateResults();
        console.log(`[ALGO] Switched and tested: ${strategyName}`);
    },

    rerun() {
        this.generateResults();
    },

    generateResults() {
        const metrics = document.getElementById('metrics-data');
        const log = document.getElementById('trade-log');
        
        // Mocking Backtest Data
        const winRate = (Math.random() * 40 + 40).toFixed(2);
        const profit = (Math.random() * 5000).toFixed(2);
        
        metrics.innerHTML = `
            <div class="stat-row"><span>Win Rate</span> <span class="profit">${winRate}%</span></div>
            <div class="stat-row"><span>Net Profit</span> <span class="profit">+$${profit}</span></div>
            <div class="stat-row"><span>Max Drawdown</span> <span class="loss">-${(Math.random() * 10).toFixed(2)}%</span></div>
        `;

        // Generating Trade History
        log.innerHTML = '';
        for(let i=1; i<=15; i++) {
            const isWin = Math.random() > 0.4;
            const amount = (Math.random() * 200).toFixed(2);
            log.innerHTML += `<div style="margin-bottom:8px">
                <span style="color:#8b949e">#${i.toString().padStart(3, '0')}</span> 
                <span class="${isWin ? 'profit' : 'loss'}">${isWin ? 'BUY CONFIRMED' : 'STOP LOSS HIT'}</span> 
                <span>$${amount}</span>
            </div>`;
        }
    }
};

window.onload = () => Backtester.generateResults();