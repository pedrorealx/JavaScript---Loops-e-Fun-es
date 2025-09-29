 function ehPrimo(numero) {
            if (numero <= 1) return false;
            for (let i = 2; i < numero; i++) {
                if (numero % i === 0) {
                    return false;
                }
            }
            return true;
        }

        let num = parseInt(prompt("Digite um número:"));
        if (ehPrimo(num)) {
            document.write(num + " é primo!");
        } else {
            document.write(num + " não é primo!");
        }