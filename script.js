document.getElementById("calcForm").addEventListener("submit", function(e) {
    e.preventDefault();
  
    const num1 = parseInt(document.getElementById("num1").value);
    const num2 = parseInt(document.getElementById("num2").value);
  
    if (isNaN(num1) || isNaN(num2)) {
      alert("Por favor, preencha ambos os números!");
      return;
    }
  
    // --- TABUADA ---
    let tabuada = "";
    for (let i = 1; i <= 10; i++) {
      tabuada += `${num2} x ${i} = ${num2 * i}<br>`;
    }
    document.getElementById("tabuadaResultado").innerHTML = tabuada;
  
    // --- FATORIAL ---
    let fatorial = 1;
    for (let i = 1; i <= num1; i++) {
      fatorial *= i;
    }
    document.getElementById("fatorialResultado").textContent = `${num1}! = ${fatorial}`;
  
    // --- PAR OU ÍMPAR ---
    let textoParImpar = `
      Número 1 (${num1}) é ${num1 % 2 === 0 ? "par" : "ímpar"}.
      <br>Número 2 (${num2}) é ${num2 % 2 === 0 ? "par" : "ímpar"}.
    `;
    document.getElementById("parImparResultado").innerHTML = textoParImpar;
  
    // --- ANIMAÇÃO SIMPLES ---
    document.querySelectorAll(".card").forEach(card => {
      card.style.backgroundColor = "#cce7ff";
      setTimeout(() => {
        card.style.backgroundColor = "white";
      }, 600);
    });
  });