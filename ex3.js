 var numero = parseInt(prompt("Digite um número para ver a tabuada:"));

        document.write("<h2>Tabuada do " + numero + "</h2>");

        for (var i = 1; i <= 10; i++) {
            document.write(numero + " x " + i + " = " + (numero * i) + "<br>");
        }