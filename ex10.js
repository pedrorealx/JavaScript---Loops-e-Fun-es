const nomes = ["Ana", "Carlos", "João", "Marina"];

        function listarNomes(lista) {
            lista.forEach(function(nome) {
                document.write("Olá, " + nome + "!<br>");
            });
        }

        listarNomes(nomes);