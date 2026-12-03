const cadastrarUsuario = () => {
    const listaRecuperada = JSON.parse(localStorage.getItem('usuarios') || '[]');

    const usuarioEmail = document.getElementById('email').value;
    const usuarioPassword = document.getElementById('password').value;
    const usuarioName = document.getElementById('name').value;
    const usuarioCity = document.getElementById('city').value;
    const usuarioState = document.getElementById('state').value;
    const usuarioCountry = document.getElementById('country').value;

    const novaLista = [
        ...listaRecuperada,
        {
            email: usuarioEmail,
            senha: usuarioPassword,
            nome: usuarioName,
            cidade: usuarioCity,
            estado: usuarioState,
            pais: usuarioCountry
        }
    ];

    localStorage.setItem('usuarios', JSON.stringify(novaLista));
};