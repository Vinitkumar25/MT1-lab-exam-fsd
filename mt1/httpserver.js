
const http = require('http');
const fs = require('fs');

let vehicles = [
    {
        id: 1,
        vehicleName: "Hyundai Creta",
        vehicleNumber: "HR26AB1234",
        type: "SUV",
        price: 1500000
    },
    {
        id: 2,
        vehicleName: "Maruti Swift",
        vehicleNumber: "DL8CAF5030",
        type: "Hatchback",
        price: 750000
    },
    {
        id: 3,
        vehicleName: "Honda City",
        vehicleNumber: "UP32CD4567",
        type: "Sedan",
        price: 1200000
    }
];

const server = http.createServer((req, res) => {

    // A1: Welcome route
    if (req.method === 'GET' && req.url === '/') {
        res.writeHead(200, {
            'Content-Type': 'text/html'
        });

        res.end(`
            <h1>Welcome to Vehicle Management System</h1>
            <p>Manage your vehicle records easily.</p>
        `);
    }

    // A2: Get all vehicles
    else if (req.method === 'GET' && req.url === '/vehicles') {
        res.writeHead(200, {
            'Content-Type': 'application/json'
        });

        res.end(JSON.stringify(vehicles));
    }

    // A3: About route
    else if (req.method === 'GET' && req.url === '/about') {
        res.writeHead(200, {
            'Content-Type': 'text/html'
        });

        res.end(`
            <h1>About Application</h1>
            <p>This is a Vehicle Management Web Application.</p>
            <p>Developed using Node.js HTTP and FS modules.</p>
        `);
    }

    // A4: Static file serving
    else if (req.method === 'GET' && req.url === '/info') {

        fs.readFile('./public/info.html', 'utf8', (err, data) => {

            if (err) {
                res.writeHead(500, {
                    'Content-Type': 'text/plain'
                });

                res.end('Error reading info file');
            }
            else {
                res.writeHead(200, {
                    'Content-Type': 'text/html'
                });

                res.end(data);
            }
        });
    }

    // A5: Add vehicle using POST
    else if (req.method === 'POST' && req.url === '/add-vehicle') {

        let body = '';

        req.on('data', chunk => {
            body += chunk;
        });

        req.on('end', () => {

            try {
                const vehicle = JSON.parse(body);

                const requiredFields = [
                    'id',
                    'vehicleName',
                    'vehicleNumber',
                    'type',
                    'price'
                ];

                const valid = requiredFields.every(field =>
                    Object.prototype.hasOwnProperty.call(vehicle, field)
                );

                if (!valid ||
                    !Number.isInteger(vehicle.id) ||
                    typeof vehicle.vehicleName !== 'string' ||
                    typeof vehicle.vehicleNumber !== 'string' ||
                    typeof vehicle.type !== 'string' ||
                    typeof vehicle.price !== 'number' ||
                    vehicle.price <= 0 ||
                    vehicle.vehicleName.trim() === '' ||
                    vehicle.vehicleNumber.trim() === '' ||
                    vehicle.type.trim() === '') {

                    res.writeHead(400, {
                        'Content-Type': 'application/json'
                    });

                    res.end(JSON.stringify({
                        message: 'Invalid or missing vehicle details'
                    }));

                    return;
                }

                vehicles.push(vehicle);

                res.writeHead(201, {
                    'Content-Type': 'application/json'
                });

                res.end(JSON.stringify({
                    message: 'Vehicle added successfully',
                    vehicle: vehicle
                }));

            }
            catch (error) {

                res.writeHead(400, {
                    'Content-Type': 'application/json'
                });

                res.end(JSON.stringify({
                    message: 'Invalid JSON format'
                }));
            }
        });
    }

    // Invalid route
    else {
        res.writeHead(404, {
            'Content-Type': 'text/plain'
        });

        res.end('404 - Page Not Found');
    }

});

// Start HTTP server
server.listen(3000, () => {
    console.log('HTTP Server running at http://localhost:3000');
});
