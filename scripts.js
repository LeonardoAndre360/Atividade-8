document.addEventListener('DOMContentLoaded', () => {
    const cepInput = document.getElementById('cep');
    const form = document.getElementById('cepForm');
    const inputs = {
        logradouro: document.getElementById('logradouro'),
        bairro: document.getElementById('bairro'),
        cidade: document.getElementById('cidade'),
        uf: document.getElementById('uf')
    };

    // Função para formatar o CEP
    function formatCEP(value) {
        const cleaned = value.replace(/\D/g, '');
        if (cleaned.length > 5) {
            return `${cleaned.slice(0, 5)}-${cleaned.slice(5, 8)}`;
        }
        return cleaned;
    }

    // Função para salvar dados no Web Storage
    function saveFormData() {
        const formData = {
            cep: cepInput.value,
            logradouro: inputs.logradouro.value,
            bairro: inputs.bairro.value,
            cidade: inputs.cidade.value,
            uf: inputs.uf.value
        };
        localStorage.setItem('formData', JSON.stringify(formData));
    }

    // Função para restaurar dados do Web Storage
    function loadFormData() {
        const savedData = localStorage.getItem('formData');
        if (savedData) {
            const formData = JSON.parse(savedData);
            cepInput.value = formData.cep;
            inputs.logradouro.value = formData.logradouro;
            inputs.bairro.value = formData.bairro;
            inputs.cidade.value = formData.cidade;
            inputs.uf.value = formData.uf;
        }
    }

    // Função para consultar o CEP na API ViaCEP
    async function fetchAddress(cep) {
        const cleanedCep = cep.replace(/\D/g, '');
        if (cleanedCep.length !== 8) {
            alert('Por favor, insira um CEP válido com 8 dígitos.');
            return;
        }

        try {
            const response = await fetch(`https://viacep.com.br/ws/${cleanedCep}/json/`);
            const data = await response.json();

            if (data.erro) {
                alert('CEP não encontrado.');
                return;
            }

            inputs.logradouro.value = data.logradouro || '';
            inputs.bairro.value = data.bairro || '';
            inputs.cidade.value = data.localidade || '';
            inputs.uf.value = data.uf || '';
            saveFormData();
        } catch (error) {
            console.error('Erro ao consultar o CEP:', error);
            alert('Erro ao consultar o CEP. Tente novamente.');
        }
    }

    // Evento para formatar o CEP enquanto digita
    cepInput.addEventListener('input', (e) => {
        e.target.value = formatCEP(e.target.value);
    });

    // Evento para consultar o CEP quando o campo perde o foco
    cepInput.addEventListener('blur', () => {
        if (cepInput.value) {
            fetchAddress(cepInput.value);
        }
    });

    // Evento para salvar dados ao alterar qualquer campo
    form.addEventListener('input', saveFormData);

    // Carregar dados salvos ao iniciar
    loadFormData();
});