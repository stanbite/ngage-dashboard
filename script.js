// N-GAGE Dashboard Logic

document.addEventListener('DOMContentLoaded', () => {
    initDashboard();
});

function initDashboard() {
    populateMiniCharts();
    populateAvatars();
    renderMainChart();
    startLiveFeed();
    simulateNumberUpdates();
    populateWorkflows();
}

// Mini Bar Charts in Metric Cards
function populateMiniCharts() {
    const charts = document.querySelectorAll('.metric-chart.bar-chart-sm');
    charts.forEach(chart => {
        for(let i=0; i<12; i++) {
            const bar = document.createElement('div');
            bar.className = 'bar-sm';
            bar.style.height = `${Math.floor(Math.random() * 80 + 20)}%`;
            chart.appendChild(bar);
        }
    });

    const lineCharts = document.querySelectorAll('.metric-chart.line-chart-sm');
    lineCharts.forEach(chart => {
        // Just create some bars for line-chart-sm as well for visual effect
        for(let i=0; i<16; i++) {
            const bar = document.createElement('div');
            bar.className = 'bar-sm';
            bar.style.background = 'var(--accent)';
            bar.style.height = `${Math.floor(Math.random() * 60 + 40)}%`;
            chart.appendChild(bar);
        }
    });
}

// Populate Active Agent Avatars
function populateAvatars() {
    const container = document.querySelector('.agent-avatars');
    if (!container) return;
    
    const colors = ['#00f2fe', '#b76cff', '#00e676', '#ffea00', '#f23a59'];
    const initials = ['A1', 'X9', 'N2', 'O4'];
    
    for (let i = 0; i < 4; i++) {
        const div = document.createElement('div');
        div.className = 'agent-avatar';
        div.style.background = colors[i];
        div.innerText = initials[i];
        container.appendChild(div);
    }
    
    const more = document.createElement('div');
    more.className = 'agent-avatar';
    more.style.background = 'rgba(255,255,255,0.1)';
    more.innerText = '+30';
    container.appendChild(more);
}

// Render the main custom CSS chart
function renderMainChart() {
    const chart = document.querySelector('.css-chart');
    if (!chart) return;
    
    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    
    days.forEach(day => {
        const group = document.createElement('div');
        group.className = 'chart-bar-group';
        
        const aiVal = Math.floor(Math.random() * 60 + 40);
        const humanVal = Math.floor(Math.random() * 30 + 10);
        
        // Tooltip
        const tooltip = document.createElement('div');
        tooltip.className = 'chart-tooltip';
        tooltip.innerHTML = `AI: ${aiVal}k <br> Human: ${humanVal}k`;
        
        // Human Bar (Bottom)
        const humanBar = document.createElement('div');
        humanBar.className = 'chart-bar human';
        humanBar.style.height = `${humanVal}%`;
        
        // AI Bar (Top)
        const aiBar = document.createElement('div');
        aiBar.className = 'chart-bar ai';
        aiBar.style.height = `${aiVal}%`;
        
        const label = document.createElement('div');
        label.className = 'chart-label';
        label.innerText = day;
        
        group.appendChild(tooltip);
        group.appendChild(aiBar);
        group.appendChild(humanBar);
        group.appendChild(label);
        
        chart.appendChild(group);
    });
}

// Simulate Live Operator Feed
function startLiveFeed() {
    const feedContainer = document.getElementById('liveFeed');
    if (!feedContainer) return;
    
    const feedActions = [
        { icon: 'ph-robot', type: 'bot', text: 'Resolved Ticket #4592 - Payment Issue' },
        { icon: 'ph-magic-wand', type: 'system', text: 'Auto-categorized 14 incoming emails' },
        { icon: 'ph-robot', type: 'bot', text: 'Generated summary for Session #2091' },
        { icon: 'ph-warning', type: 'alert', text: 'Escalated Session #1092 to Human Agent' },
        { icon: 'ph-robot', type: 'bot', text: 'Sent welcome flow to 5 new users' },
        { icon: 'ph-plugs-connected', type: 'system', text: 'Synced customer knowledge base' }
    ];

    function addFeedItem() {
        if (feedContainer.children.length > 8) {
            feedContainer.removeChild(feedContainer.lastChild);
        }
        
        const action = feedActions[Math.floor(Math.random() * feedActions.length)];
        
        const item = document.createElement('div');
        item.className = 'feed-item';
        
        const time = new Date().toLocaleTimeString([], { hour12: false });
        
        item.innerHTML = `
            <div class="feed-icon ${action.type}">
                <i class="ph ${action.icon}"></i>
            </div>
            <div class="feed-content">
                <div class="feed-title">${action.text}</div>
                <div class="feed-time">${time} • N-GAGE Model v4</div>
            </div>
        `;
        
        feedContainer.prepend(item);
        
        setTimeout(addFeedItem, Math.random() * 3000 + 2000);
    }
    
    // Initial pop
    for(let i=0; i<4; i++) {
        addFeedItem();
    }
}

// Simulate numbers updating
function simulateNumberUpdates() {
    const resolutionsElem = document.getElementById('val-resolutions');
    const responseElem = document.getElementById('val-response');
    let resCount = 14284;
    
    setInterval(() => {
        resCount += Math.floor(Math.random() * 3);
        if (resolutionsElem) resolutionsElem.innerText = resCount.toLocaleString();
    }, 4000);

    setInterval(() => {
        const responses = [1.8, 1.7, 1.9, 1.8, 1.6];
        if (responseElem) {
            responseElem.innerText = responses[Math.floor(Math.random() * responses.length)] + 's';
        }
    }, 5000);
}

// Workflows list
function populateWorkflows() {
    const list = document.querySelector('.workflows-list');
    if (!list) return;
    
    const workflows = [
        { icon: 'ph-envelope-simple-open', name: 'Email Triage', calls: '24.5k requests' },
        { icon: 'ph-shopping-cart', name: 'Refund Processing', calls: '1.2k requests' },
        { icon: 'ph-users', name: 'Lead Qualification', calls: '8.4k requests' }
    ];
    
    workflows.forEach(wf => {
        const item = document.createElement('div');
        item.className = 'workflow-item';
        item.innerHTML = `
            <div class="wf-info">
                <div class="wf-icon"><i class="ph ${wf.icon}"></i></div>
                <div class="wf-text">
                    <h4>${wf.name}</h4>
                    <p>${wf.calls}</p>
                </div>
            </div>
            <div class="wf-status">Active</div>
        `;
        list.appendChild(item);
    });
}
