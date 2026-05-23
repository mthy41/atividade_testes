TestFramework.test("registerVehicle should add a vehicle to the list", function() {
    const initialLength = vehicles.length;
    registerVehicle("Gol", "Volkswagen", 2020, 45000, "Preto");
    TestFramework.assertEquals(initialLength + 1, vehicles.length);
});

TestFramework.test("searchVehicle should return correct results", function() {
    vehicles = [];
    registerVehicle("Gol", "Volkswagen", 2020, 45000, "Preto");
    registerVehicle("Onix", "Chevrolet", 2019, 50000, "Branco");
    
    const results = searchVehicle("Gol");
    TestFramework.assertEquals(1, results.length);
    TestFramework.assertEquals("Gol", results[0].model);
});

TestFramework.test("averagePrice should calculate correctly", function() {
    vehicles = []; 
    registerVehicle("Carro1", "Marca1", 2020, 10000, "Azul");
    registerVehicle("Carro2", "Marca2", 2021, 20000, "Vermelho");
    
    const avg = averagePrice();
    TestFramework.assertEquals(15000, avg);
});

TestFramework.test("searchVehicle should be case insensitive", function() {
    vehicles = [];
    registerVehicle("Gol", "Volkswagen", 2020, 45000, "Preto");
    
    const results = searchVehicle("gol");
    TestFramework.assertEquals(1, results.length);
});

window.addEventListener('load', function() {
    TestFramework.runTests();
});
