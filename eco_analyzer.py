import sqlite3
import datetime

def setup_database():
    """Sets up a local database to store industrial water data."""
    conn = sqlite3.connect(':memory:') # Using in-memory DB for quick testing
    cursor = conn.cursor()
    
    # Create a table to track water usage
    cursor.execute('''
        CREATE TABLE water_metrics (
            record_id INTEGER PRIMARY KEY AUTOINCREMENT,
            plant_section TEXT,
            record_date DATE,
            water_intake_gallons REAL,
            water_recycled_gallons REAL,
            wastewater_discharged_gallons REAL
        )
    ''')
    
    # Insert some sample data (simulating chemical plant data)
    sample_data =[
        ('Cooling Tower', '2024-03-01', 50000, 35000, 10000),
        ('Reactor Unit A', '2024-03-01', 20000, 5000, 14000),
        ('Boiler System', '2024-03-02', 30000, 20000, 8000),
        ('Filtration Unit', '2024-03-02', 15000, 12000, 2000),
    ]
    
    cursor.executemany('''
        INSERT INTO water_metrics (plant_section, record_date, water_intake_gallons, water_recycled_gallons, wastewater_discharged_gallons)
        VALUES (?, ?, ?, ?, ?)
    ''', sample_data)
    
    conn.commit()
    return conn

def calculate_eco_score(recycling_rate):
    """Assigns an Eco-Score based on the percentage of water recycled."""
    if recycling_rate >= 80:
        return 'A+ (Excellent Sustainability)'
    elif recycling_rate >= 60:
        return 'B (Good - Keep Optimizing)'
    elif recycling_rate >= 40:
        return 'C (Average - Needs Improvement)'
    elif recycling_rate >= 20:
        return 'D (Poor - High Resource Waste)'
    else:
        return 'F (Critical - Immediate Action Required)'

def analyze_water_footprint(conn):
    """Analyzes the data and generates the Water Footprint Report."""
    cursor = conn.cursor()
    
    # SQL Query to aggregate the data
    cursor.execute('''
        SELECT 
            SUM(water_intake_gallons) as total_intake,
            SUM(water_recycled_gallons) as total_recycled,
            SUM(wastewater_discharged_gallons) as total_discharged
        FROM water_metrics
    ''')
    
    result = cursor.fetchone()
    total_intake = result[0]
    total_recycled = result[1]
    total_discharged = result[2]
    
    # Mathematical calculations for the analyzer
    water_footprint = total_intake - total_recycled
    recycling_rate = (total_recycled / total_intake) * 100 if total_intake > 0 else 0
    eco_score = calculate_eco_score(recycling_rate)
    
    # Print the Dashboard Report
    print("="*50)
    print(" 🌍 WATER FOOTPRINT & ECO-SCORING DASHBOARD 🌍")
    print("="*50)
    print(f"Date of Analysis: {datetime.date.today()}\n")
    
    print("--- RAW METRICS ---")
    print(f"Total Water Intake:      {total_intake:,.2f} Gallons")
    print(f"Total Water Recycled:    {total_recycled:,.2f} Gallons")
    print(f"Total Wastewater:        {total_discharged:,.2f} Gallons\n")
    
    print("--- ANALYTICS ---")
    print(f"Calculated Water Footprint: {water_footprint:,.2f} Gallons")
    print(f"Overall Recycling Rate:     {recycling_rate:.2f}%\n")
    
    print("--- FINAL SYSTEM RATING ---")
    print(f"Assigned Eco-Score: {eco_score}")
    print("="*50)

# Main execution block
if __name__ == "__main__":
    database_connection = setup_database()
    analyze_water_footprint(database_connection)