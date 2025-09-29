function somaN(n) {
            let soma = 0;
            let i = 1;
            while (i <= n) {
                soma += i;
                i++;
            }
            return soma;
        }

        let n = parseInt(prompt("Digite um número:"));
        document.write("A soma dos " + n + " primeiros números é: " + somaN(n));