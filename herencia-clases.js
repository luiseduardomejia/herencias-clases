// --- reflejar console.log en la pantalla ---
(function interceptarConsoleLog() {
    const salida = document.getElementById('salida');
    const original = console.log;
    console.log = function (...args) {
      original.apply(console, args);
      if (salida) {
        const div = document.createElement('div');
        div.className = 'linea';
        div.textContent = args.map(a => (
          typeof a === 'object' ? JSON.stringify(a) : String(a)
        )).join(' ');
        salida.appendChild(div);
      }
    };
  })();
  
  
  // 1️⃣ Vehículo → Auto
  class Vehiculo {
    constructor(marca, modelo) {
      this.marca = marca;
      this.modelo = modelo;
    }
  
    encender() {
      console.log(`${this.marca} ${this.modelo} está encendido.`);
    }
  }
  
  class Auto extends Vehiculo {
    conducir() {
      console.log(`${this.marca} ${this.modelo} está siendo conducido.`);
    }
  }
  
  // 2️⃣ Animal → Perro
  class Animal {
    constructor(nombre) {
      this.nombre = nombre;
    }
  
    comer() {
      console.log(`${this.nombre} está comiendo.`);
    }
  }
  
  class Perro extends Animal {
    ladrar() {
      console.log(`${this.nombre} está ladrando.`);
    }
  }
  
  // 3️⃣ Persona → Estudiante
  class Persona {
    constructor(nombre, edad) {
      this.nombre = nombre;
      this.edad = edad;
    }
  
    saludar() {
      console.log(`Hola, soy ${this.nombre} y tengo ${this.edad} años.`);
    }
  }
  
  class Estudiante extends Persona {
    estudiar() {
      console.log(`${this.nombre} está estudiando.`);
    }
  }
  
  // 4️⃣ Empleado → Gerente
  class Empleado {
    constructor(nombre, salario) {
      this.nombre = nombre;
      this.salario = salario;
    }
  
    trabajar() {
      console.log(`${this.nombre} está trabajando.`);
    }
  }
  
  class Gerente extends Empleado {
    supervisar() {
      console.log(`${this.nombre} está supervisando al equipo.`);
    }
  }
  
  // 5️⃣ Dispositivo → Celular
  class Dispositivo {
    constructor(nombre) {
      this.nombre = nombre;
    }
  
    encender() {
      console.log(`${this.nombre} se ha encendido.`);
    }
  }
  
  class Celular extends Dispositivo {
    llamar() {
      console.log(`${this.nombre} está realizando una llamada.`);
    }
  }
  
  // Función que crea UNA instancia por cada hija y ejecuta sus métodos 
  function ejecutarEjemplos() {
    // Auto
    const auto1 = new Auto("Toyota", "Corolla");
    auto1.encender();
    auto1.conducir();
  
    // Perro
    const perro1 = new Perro("Max");
    perro1.comer();
    perro1.ladrar();
  
    // Estudiante
    const estudiante1 = new Estudiante("Luis", 25);
    estudiante1.saludar();
    estudiante1.estudiar();
  
    // Gerente
    const gerente1 = new Gerente("Carla", 8000);
    gerente1.trabajar();
    gerente1.supervisar();
  
    // Celular
    const celular1 = new Celular("iPhone 15");
    celular1.encender();
    celular1.llamar();
  }
  
  // --- botones ---
  document.getElementById('btn-ejecutar')?.addEventListener('click', ejecutarEjemplos);
  
  document.getElementById('btn-limpiar')?.addEventListener('click', () => {
    const salida = document.getElementById('salida');
    if (salida) salida.innerHTML = '';
  });
  