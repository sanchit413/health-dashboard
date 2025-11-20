fetch('http://localhost:5000/')
  .then(res => res.text())
  .then(console.log)
  .catch(console.error);
