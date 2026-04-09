window.CIDADES_PROVA = {
    "AC": ["Rio Branco"],
    "AL": ["Maceió"],
    "AM": ["Manaus"],
    "AP": ["Macapá"],
    "BA": ["Salvador", "Feira de Santana", "Vitória da Conquista", "Itabuna"],
    "CE": ["Fortaleza", "Juazeiro do Norte", "Sobral"],
    "DF": ["Brasília"],
    "ES": ["Vitória", "Vila Velha", "Serra"],
    "GO": ["Goiânia", "Aparecida de Goiânia", "Anápolis"],
    "MA": ["São Luís", "Imperatriz"],
    "MG": ["Belo Horizonte", "Uberlândia", "Contagem", "Juiz de Fora", "Betim"],
    "MS": ["Campo Grande", "Dourados"],
    "MT": ["Cuiabá", "Várzea Grande"],
    "PA": ["Belém", "Ananindeua", "Santarém"],
    "PB": ["João Pessoa", "Campina Grande"],
    "PE": ["Recife", "Jaboatão dos Guararapes", "Olinda", "Caruaru", "Petrolina"],
    "PI": ["Teresina"],
    "PR": ["Curitiba", "Londrina", "Maringá", "Ponta Grossa", "Cascavel"],
    "RJ": ["Rio de Janeiro", "São Gonçalo", "Duque de Caxias", "Nova Iguaçu", "Niterói", "Campos dos Goytacazes", "Macaé"],
    "RN": ["Natal", "Mossoró"],
    "RO": ["Porto Velho"],
    "RR": ["Boa Vista"],
    "RS": ["Porto Alegre", "Caxias do Sul", "Canoas", "Pelotas", "Santa Maria"],
    "SC": ["Florianópolis", "Joinville", "Blumenau", "São José"],
    "SE": ["Aracaju"],
    "SP": ["São Paulo", "Guarulhos", "Campinas", "São Bernardo do Campo", "Santo André", "Osasco", "São José dos Campos", "Ribeirão Preto", "Santos"],
    "TO": ["Palmas"]
};

window.CIDADE_UTILS = {
    determinarCidadeProva: function(cidade, uf) {
        if (!window.CIDADES_PROVA || !window.CIDADES_PROVA[uf]) return null;
        const cidadesEstado = window.CIDADES_PROVA[uf];
        
        // Se a cidade do candidato for uma cidade de prova, retorna ela mesma
        const cidadeNormalizada = cidade.toUpperCase().trim();
        const cidadeProva = cidadesEstado.find(c => c.toUpperCase().trim() === cidadeNormalizada);
        
        if (cidadeProva) return cidadeProva;
        
        // Caso contrário, retorna a primeira cidade de prova do estado (simplificação)
        return cidadesEstado[0];
    }
};