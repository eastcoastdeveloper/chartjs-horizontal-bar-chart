const ctx = document.getElementById('myChart').getContext('2d');

new Chart(ctx, {
  type: 'bar',
  data: {
    labels: ['Books', 'Courses', 'Consulting', 'Hosting', 'Themes', 'Plugins'],
    datasets: [
      {
        label: 'Sales',
        data: [32, 54, 18, 41, 27, 46],
        backgroundColor: 'rgba(54, 162, 235, 0.7)',
        borderColor: 'rgb(54, 162, 235)',
        borderWidth: 1,
      },
    ],
  },
  options: {
    indexAxis: 'y', // This makes it horizontal
    responsive: true,
    scales: {
      x: {
        beginAtZero: true,
        ticks: {
          stepSize: 10,
        },
      },
    },
    plugins: {
      tooltip: {
        callbacks: {
          label: (context) => `${context.formattedValue} units`,
        },
      },
      legend: {
        display: true,
      },
      title: {
        display: true,
        text: 'Sales Performance (Horizontal Bar Chart)',
      },
    },
  },
});
