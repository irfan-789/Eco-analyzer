// Variable to store the Chart instance so we can destroy and recreate it
let waterChartInstance = null;

document.getElementById('waterForm').addEventListener('submit', function(e) {
    e.preventDefault(); // Prevent page reload

    // 1. Get Input Values
    const showers = parseFloat(document.getElementById('showers').value) || 0;
    const duration = parseFloat(document.getElementById('duration').value) || 0;
    const laundryWeek = parseFloat(document.getElementById('laundry').value) || 0;
    const dishes = parseFloat(document.getElementById('dishes').value) || 0;
    const garden = parseFloat(document.getElementById('garden').value) || 0;
    const drinking = parseFloat(document.getElementById('drinking').value) || 0;

    // 2. Calculation Logic
    // Shower: 9 liters per minute
    const dailyShowerWater = showers * duration * 9;
    // Laundry: 50 liters per load (Convert weekly to daily)
    const dailyLaundryWater = (laundryWeek * 50) / 7;
    // Dishes: 15 liters per wash
    const dailyDishWater = dishes * 15;
    
    // Total footprint per day
    const totalUsage = dailyShowerWater + dailyLaundryWater + dailyDishWater + garden + drinking;

    // 3. Determine Eco Score
    let ecoScoreText = '';
    let ecoColor = '';
    let customTip = '';

    if (totalUsage <= 100) {
        ecoScoreText = 'Excellent (Green)';
        ecoColor = 'var(--score-excellent)';
        customTip = 'Amazing job! You are a true water conservation hero.';
    } else if (totalUsage <= 200) {
        ecoScoreText = 'Moderate (Yellow)';
        ecoColor = 'var(--score-moderate)';
        customTip = 'You are doing okay, but there is room for improvement. Check out our tips below!';
    } else {
        ecoScoreText = 'Poor (Red)';
        ecoColor = 'var(--score-poor)';
        customTip = 'Your water usage is quite high. Consider applying the tips below to reduce your footprint.';
    }

    // 4. Update the DOM
    document.getElementById('totalUsage').innerText = totalUsage.toFixed(1);
    
    const ecoBadge = document.getElementById('ecoBadge');
    ecoBadge.innerText = ecoScoreText;
    ecoBadge.style.backgroundColor = ecoColor;

    document.getElementById('dynamicTip').innerText = customTip;

    // 5. Show Results Section & Scroll to it
    const resultsSection = document.getElementById('results');
    resultsSection.classList.remove('hidden');
    resultsSection.scrollIntoView({ behavior: 'smooth' });

    // 6. Generate the Pie Chart
    generateChart(dailyShowerWater, dailyLaundryWater, dailyDishWater, garden, drinking);
});

function generateChart(shower, laundry, dishes, garden, drinking) {
    const ctx = document.getElementById('waterChart').getContext('2d');

    // Destroy existing chart if user calculates multiple times
    if (waterChartInstance != null) {
        waterChartInstance.destroy();
    }

    waterChartInstance = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels:['Showers', 'Laundry', 'Dishwashing', 'Gardening', 'Drinking'],
            datasets: [{
                data:[
                    shower.toFixed(1), 
                    laundry.toFixed(1), 
                    dishes.toFixed(1), 
                    garden.toFixed(1), 
                    drinking.toFixed(1)
                ],
                backgroundColor:[
                    '#0288D1', // Primary Blue
                    '#2E7D32', // Primary Green
                    '#29b6f6', // Light Blue
                    '#81c784', // Light Green
                    '#f39c12'  // Orange/Yellow for drinking
                ],
                borderWidth: 2,
                borderColor: '#ffffff'
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    position: 'bottom',
                },
                title: {
                    display: true,
                    text: 'Daily Water Distribution (Liters)'
                }
            }
        }
    });
}