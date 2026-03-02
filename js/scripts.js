document.getElementById("login").addEventListener("submit", function(event){

    event.preventDefault();

    var password = document.getElementById('password').value;
    var username = document.getElementById('username').value;

    if(username==='Eugenia' && password==='123'){
        var url = "admin.html?usuario=" + username;
        window.location.href = "./admin.html?";
    } else if (username==='todos' && password==='456'){
        var url = "album.html?usuario=" + username;
        window.location.href = "./album.html?";
    } else{
        alert("Credenciales inválidas")
    }
});

var urlParams = new URLSearchParams(window.location.search);
        var username = urlParams.get('usuario');
        document.addEventListener('DOMContentLoaded', function() {
            if (username) {
                document.getElementById('welcome-Message').textContent = '¡Bienvenido, ' + username + '!';
            } else {
                document.getElementById('welcome-Message').textContent = 'Usuario no especificado';
            }
        });