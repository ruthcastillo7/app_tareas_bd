// VANILA JS

//1. Base de Datos simulada
// esta variablesimula una respuesta de tipo json desde el servidor
let tasks=[]


//2. existen 2 : renderizado por hidratacion y por 
// funcion para renderizar (aacion de crear elementos en mi navegador) tareas
// renderizar: es la accion que realiza el navegador ante la accion de un usuario
const renderTasks=()=>{
    const containerTasks=document.querySelector("#tasks")
    containerTasks.innerHTML=""
    tasks.forEach((el)=>{
        const div=document.createElement("div") // esto creara un div automatico
        div.className="task" + (el.done?" task-done":"") //aqui agregamos un espacio para en " task-done" (tambien se puede agregar en "task ") para que pueda usar las dos clases "task" y "task-done" del style.css
        //agregaras al div la clase tasks y si es que mi tasks es de tipo done agregaras div. sera como hacer esto en css "<div class="tasks.done"></div>"
        
        // <div class="task task-done"><>
        div.innerHTML=`
        <span>${el.text}</span>
        <div>
          <button onclick="toggleDone(${el.id})">✅</button>
          <button onclick="editTask(${el.id})">🖋️</button>
          <button onclick="deleteTask(${el.id})">🗑️</button>
        <div>
        `
        containerTasks.appendChild(div)
    })
}

//3. creando funcion para agregar una tarea
const addTask=()=>{
    const input=document.querySelector("#taskInput")
    // alidacion para evitar espacios
    const cleanText=input.value.trim()
    // validacion para evitar tareas vacias
    if (cleanText=="") return Swal.fire({
        icon: "error",
        title: "Completar campo",
        text: "Something went wrong!",
        footer: '<a href="#">Why do I have this issue?</a>'
      });
    // crear nuestro objeto 
    const newTask={
        id: Date.now(),//Simula ID de BD    genera demanera automatica la hora
        text:cleanText,
        done:false
    }
    //agregar a mi base datos (variable de tipo tasks)
    //tasks.push(newTask) //usando metodos
    tasks=[...tasks,newTask] // con es6 destructurin
    // limpiar input
    input.value=""
    // renderiza
    Swal.fire({
        position: "top-end",
        icon: "success",
        title: "Tarea agregada",
        showConfirmButton: false,
        timer: 900
      });
    renderTasks()
}

//4. marcar taeas como completado
const toggleDone=(id)=>{
    tasks=tasks.map(el=>
        el.id === id?{...el,done:!el.done}:el
    )
    renderTasks()
}

//5. editar una tarea
const editTask=(id)=>{
    const task=tasks.find(t=>t.id===id) //accedo a mi array tareas y a esa lista busco una tarea cuyo id sea igual al id que me pase la persona. si coincide capturar dicha tarea
    //const newText=prompt("Editar la tarea:") // prompt es similar a alert pero muestra mensaje e input, permite ingresar texto. el primer parametro es TITULO de la alerta y el segundo parametro es un objeto (escribe el usuario). En newTask se almacena lo que ingrese.
        Swal.fire({
            title: "¿Editar tarea?",
            input: "text",
            inputValue:task.text,
            inputAttributes: {
              autocapitalize: "off"
            },
            showCancelButton: true,
            confirmButtonText: "Cambiar",
            showLoaderOnConfirm: true,
            preConfirm: async (login) => {
              
            },
            allowOutsideClick: () => !Swal.isLoading()
          }).then((result) => {
            var newText=result.value
            //5.1. validacion
            if (newText === null || newText.trim() ==="") return
        
            //5.2. recorrer la tarea, una vez encontrado la tarea con el id indicado setear el nuevo texto
            tasks=tasks.map(el=>
                el.id === id ? {...el,text:newText}:el
            )
            renderTasks()
          })
    
}

//6. eliminar tarea
const deleteTask=(id)=>{
    tasks=tasks.filter(t=>t.id!==id) //devuelveme todas las tareas menos el del id.
    Swal.fire({
        position: "top-end",
        icon: "warning",
        title: "Se elimino la tarea",
        showConfirmButton: false,
        timer: 900
      });
    renderTasks()
}