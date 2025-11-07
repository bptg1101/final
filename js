 

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAIUl4qPOWQGXa0ULBcCFvhsV0HZ9Jf30E",
  authDomain: "mis-pastelitos-e3625.firebaseapp.com",
  projectId: "mis-pastelitos-e3625",
  storageBucket: "mis-pastelitos-e3625.firebasestorage.app",
  messagingSenderId: "1026345653403",
  appId: "1:1026345653403:web:1954b7f7d2c361f5abe23e"
};

// Initialize Firebase
Firebase.initializeApp(firebaseConfig);
const db = Firebase.Firestore ();


let nombre = "";
let telefono = "";
let producto = "";
let cantidad = "";
let mensaje = "";

let numeromispastelitos = 4341286993;

function EnviarMensaje(){
    //console.log("aqui es el inicio de la funcion");

    //obtener inputs y los guardo en mis variables
    nombre = document.getElementById("nombre").Value;
    telefono = document.getElementById("telefono").Value;
    producto = document.getElementById("producto").Value;
    cantidad = document.getElementById("cantidad").Value;

    //console.log(nombre);
    //console.log(telefono);
    //console.log(producto);
    //console.log(cantidad);

    //contruir el mensaje con las variables obtenidas
    mensaje = `hola mi nombre es ${nombre},quisiera hacer un pedido para el dia ${fecha-pedido}`;
    //console.log(mensaje);

    //enviar un alert al usuario para confirmar
    alert(`estamos a punto de hacer un pedido para ti ${nombre}, con exito`);

    //ocultar el formulario 
    document.getElementById("formulario de pedido").style.display = "none";

    //mostrar mensaje de espera
    document.getElementById("mensaje_espera").style.display = "block";
    //construir el url con el api general de whatsapp
    const url= `https://api.whatsapp.com/send?phone=${numeromispastelitos}&text=${encodeURIComponet(mensaje)}`;

    //Aqui subimos el cliente
    guardarcliente();

    //voy a enviar el mensaje
    window.open(url, "_blank");

}

function guardarcliente(){
    try {
        db.collection("clientes").add({
            nombre,
            telefono,
            producto,
            cantidad
        });
        console.log("Usuario agregado");
    } catch (error) {
      console.error("error al agregar usuario");
    }    
    
};

 
    