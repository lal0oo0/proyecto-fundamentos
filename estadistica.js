// Dibujar gráfica usando datos cargados desde el PHP
fetch("getData.php")
    .then(res => res.json())
    .then(data => {

        if (data.error) {
            console.error("Error en BD:", data.error);
            return;
        }

        // Extraer valores
        const valores = [
            data["Pagos a Créditos"],
            data["Devoluciones"],
            data["Ventas"]
        ];

        const ctx = document.getElementById('barChart');

        new Chart(ctx, {
            type: 'bar',
            data: {
                labels: ["Pagos a Créditos", "Devoluciones", "Ventas"],
                datasets: [{
                    label: "Cantidad",
                    data: valores,
                    borderWidth: 1
                }]
            },
            options: {
                scales: {
                    y: {
                        beginAtZero: true
                    }
                },
                plugins: {
                    legend: {
                        labels: { color: "black" }
                    }
                }
            }
        });
    })
    .catch(err => console.error("Error al obtener datos:", err));
