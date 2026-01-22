// ========================================
// PORTAFOLIO DE EVIDENCIAS - JAVASCRIPT
// ========================================

// Variables globales
let unidadActual = '';
let subseccionActual = '';

// Nombres de las unidades
const nombresUnidades = {
    'U1': 'Introducción al Desarrollo Web Orientado a Servicios',
    'U2': 'Implementación de Interfaz de Programación de Aplicaciones (API)',
    'U3': 'Desarrollo de una Interfaz de Programación de Aplicaciones (API)',
    'U4': 'Implementación'
};

// ========== NAVEGACIÓN PRINCIPAL ==========
function navegarA(seccion) {
    const secciones = document.querySelectorAll('.seccion');
    secciones.forEach(s => s.classList.remove('active'));
    
    const seccionElemento = document.getElementById(`seccion-${seccion}`);
    if (seccionElemento) {
        seccionElemento.classList.add('active');
    }
    
    const botones = document.querySelectorAll('.nav-btn');
    botones.forEach(btn => btn.classList.remove('active'));
    
    const botonActivo = document.getElementById(`btn-${seccion}`);
    if (botonActivo) {
        botonActivo.classList.add('active');
    }
}

// ========== MENÚ MÓVIL ==========
function toggleMenu() {
    const navMobile = document.getElementById('navMobile');
    navMobile.classList.toggle('active');
}

// ========== ABRIR UNIDAD ==========
function abrirUnidad(unidad) {
    unidadActual = unidad;
    
    document.getElementById('seccion-inicio').classList.remove('active');
    document.getElementById('seccion-unidades').classList.add('active');
    
    // Actualizar título y descripción
    document.getElementById('unidadTitulo').textContent = `Unidad ${unidad.replace('U', '')}`;
    document.getElementById('unidadDescripcion').textContent = nombresUnidades[unidad];
    
    document.getElementById('evidenciaEditor').style.display = 'none';
    document.querySelector('.subsecciones-grid').style.display = 'grid';
}

// ========== VOLVER A INICIO ==========
function volverInicio() {
    document.getElementById('seccion-unidades').classList.remove('active');
    document.getElementById('seccion-inicio').classList.add('active');
    
    unidadActual = '';
    subseccionActual = '';
}

// ========== ABRIR SUBSECCIÓN ==========
function abrirSubseccion(subseccion) {
    subseccionActual = subseccion;
    
    document.querySelector('.subsecciones-grid').style.display = 'none';
    
    const editor = document.getElementById('evidenciaEditor');
    editor.style.display = 'block';
    
    document.getElementById('evidenciaTitulo').textContent = 
        `${unidadActual} - ${subseccion}`;
    
    cargarEvidencia();
    cargarArchivosGuardados();
}

// ========== CARGAR IMAGEN ==========
function cargarImagen(event, tipo) {
    const file = event.target.files[0];
    if (!file) return;
    
    const reader = new FileReader();
    
    reader.onload = function(e) {
        const imageData = e.target.result;
        
        let previewId = '';
        let storageKey = '';
        
        if (tipo === 'profile') {
            previewId = 'profileImagePreview';
            storageKey = 'profileImage';
        } else if (tipo === 'member1') {
            previewId = 'member1ImagePreview';
            storageKey = 'member1Image';
        } else if (tipo === 'member2') {
            previewId = 'member2ImagePreview';
            storageKey = 'member2Image';
        }
        
        const preview = document.getElementById(previewId);
        preview.innerHTML = `<img src="${imageData}" alt="Imagen">`;
        
        localStorage.setItem(storageKey, imageData);
    };
    
    reader.readAsDataURL(file);
}

// ========== GUARDAR EVIDENCIA ==========
function guardarEvidencia() {
    const texto = document.getElementById('evidenciaTexto').value;
    const key = `evidencia_${unidadActual}_${subseccionActual}`;
    
    localStorage.setItem(key, texto);
    actualizarContador();
}

// ========== CARGAR EVIDENCIA ==========
function cargarEvidencia() {
    const key = `evidencia_${unidadActual}_${subseccionActual}`;
    const textoGuardado = localStorage.getItem(key) || '';
    
    document.getElementById('evidenciaTexto').value = textoGuardado;
    actualizarContador();
}

// ========== ACTUALIZAR CONTADOR ==========
function actualizarContador() {
    const texto = document.getElementById('evidenciaTexto').value;
    document.getElementById('charCount').textContent = texto.length;
}

// ========== SUBIR ARCHIVO (PDF/WORD) ==========
function subirArchivo(event) {
    const file = event.target.files[0];
    if (!file) return;
    
    const tiposPermitidos = [
        'application/pdf',
        'application/msword',
        'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
    ];
    
    if (!tiposPermitidos.includes(file.type)) {
        alert('Solo se permiten archivos PDF y Word (.doc, .docx)');
        return;
    }
    
    const maxSize = 5 * 1024 * 1024;
    if (file.size > maxSize) {
        alert('El archivo es demasiado grande. Máximo 5MB');
        return;
    }
    
    const reader = new FileReader();
    
    reader.onload = function(e) {
        const archivoData = {
            nombre: file.name,
            tipo: file.type,
            tamaño: file.size,
            data: e.target.result,
            fecha: new Date().toISOString()
        };
        
        guardarArchivo(archivoData);
        mostrarArchivos();
        event.target.value = '';
    };
    
    reader.readAsDataURL(file);
}

// ========== GUARDAR ARCHIVO ==========
function guardarArchivo(archivo) {
    const key = `archivos_${unidadActual}_${subseccionActual}`;
    let archivos = JSON.parse(localStorage.getItem(key) || '[]');
    archivos.push(archivo);
    localStorage.setItem(key, JSON.stringify(archivos));
}

// ========== CARGAR ARCHIVOS GUARDADOS ==========
function cargarArchivosGuardados() {
    mostrarArchivos();
}

// ========== MOSTRAR ARCHIVOS ==========
function mostrarArchivos() {
    const key = `archivos_${unidadActual}_${subseccionActual}`;
    const archivos = JSON.parse(localStorage.getItem(key) || '[]');
    
    const listaArchivos = document.getElementById('listaArchivos');
    
    if (archivos.length === 0) {
        listaArchivos.innerHTML = '<p class="no-archivos">No hay archivos adjuntos</p>';
        return;
    }
    
    let html = '<div class="archivos-container">';
    
    archivos.forEach((archivo, index) => {
        const extension = archivo.nombre.split('.').pop().toUpperCase();
        const tamañoMB = (archivo.tamaño / (1024 * 1024)).toFixed(2);
        const fecha = new Date(archivo.fecha).toLocaleDateString('es-MX');
        
        html += `
            <div class="archivo-item">
                <div class="archivo-icon">📄</div>
                <div class="archivo-info">
                    <div class="archivo-nombre">${archivo.nombre}</div>
                    <div class="archivo-detalles">${extension} • ${tamañoMB} MB • ${fecha}</div>
                </div>
                <div class="archivo-acciones">
                    <button onclick="descargarArchivo(${index})" class="btn-descargar" title="Descargar">
                        ⬇️
                    </button>
                    <button onclick="eliminarArchivo(${index})" class="btn-eliminar" title="Eliminar">
                        🗑️
                    </button>
                </div>
            </div>
        `;
    });
    
    html += '</div>';
    listaArchivos.innerHTML = html;
}

// ========== DESCARGAR ARCHIVO ==========
function descargarArchivo(index) {
    const key = `archivos_${unidadActual}_${subseccionActual}`;
    const archivos = JSON.parse(localStorage.getItem(key) || '[]');
    
    if (archivos[index]) {
        const archivo = archivos[index];
        const link = document.createElement('a');
        link.href = archivo.data;
        link.download = archivo.nombre;
        link.click();
    }
}

// ========== ELIMINAR ARCHIVO ==========
function eliminarArchivo(index) {
    if (!confirm('¿Estás seguro de eliminar este archivo?')) {
        return;
    }
    
    const key = `archivos_${unidadActual}_${subseccionActual}`;
    let archivos = JSON.parse(localStorage.getItem(key) || '[]');
    archivos.splice(index, 1);
    localStorage.setItem(key, JSON.stringify(archivos));
    mostrarArchivos();
}

// ========== GUARDAR DATOS DE PERFIL ==========
function guardarPerfil() {
    const campos = ['profileNombre', 'profileMatricula', 'profileCarrera', 'profileSemestre'];
    campos.forEach(campo => {
        const elemento = document.getElementById(campo);
        if (elemento) {
            localStorage.setItem(campo, elemento.value);
        }
    });
}

// ========== CARGAR DATOS DE PERFIL ==========
function cargarPerfil() {
    const campos = ['profileNombre', 'profileMatricula', 'profileCarrera', 'profileSemestre'];
    campos.forEach(campo => {
        const elemento = document.getElementById(campo);
        const valorGuardado = localStorage.getItem(campo);
        if (elemento && valorGuardado) {
            elemento.value = valorGuardado;
        }
    });
    
    const imagenPerfil = localStorage.getItem('profileImage');
    if (imagenPerfil) {
        document.getElementById('profileImagePreview').innerHTML = 
            `<img src="${imagenPerfil}" alt="Perfil">`;
    }
}

// ========== GUARDAR DATOS DE EQUIPO ==========
function guardarEquipo() {
    const campos = ['member1Nombre', 'member1Matricula', 'member2Nombre', 'member2Matricula'];
    campos.forEach(campo => {
        const elemento = document.getElementById(campo);
        if (elemento) {
            localStorage.setItem(campo, elemento.value);
        }
    });
}

// ========== CARGAR DATOS DE EQUIPO ==========
function cargarEquipo() {
    const campos = ['member1Nombre', 'member1Matricula', 'member2Nombre', 'member2Matricula'];
    campos.forEach(campo => {
        const elemento = document.getElementById(campo);
        const valorGuardado = localStorage.getItem(campo);
        if (elemento && valorGuardado) {
            elemento.value = valorGuardado;
        }
    });
    
    const imagenMember1 = localStorage.getItem('member1Image');
    if (imagenMember1) {
        document.getElementById('member1ImagePreview').innerHTML = 
            `<img src="${imagenMember1}" alt="Miembro 1">`;
    }
    
    const imagenMember2 = localStorage.getItem('member2Image');
    if (imagenMember2) {
        document.getElementById('member2ImagePreview').innerHTML = 
            `<img src="${imagenMember2}" alt="Miembro 2">`;
    }
}

// ========== INICIALIZACIÓN ==========
document.addEventListener('DOMContentLoaded', function() {
    cargarPerfil();
    cargarEquipo();
    
    const camposPerfil = ['profileNombre', 'profileMatricula', 'profileCarrera', 'profileSemestre'];
    camposPerfil.forEach(campo => {
        const elemento = document.getElementById(campo);
        if (elemento) {
            elemento.addEventListener('input', guardarPerfil);
        }
    });
    
    const camposEquipo = ['member1Nombre', 'member1Matricula', 'member2Nombre', 'member2Matricula'];
    camposEquipo.forEach(campo => {
        const elemento = document.getElementById(campo);
        if (elemento) {
            elemento.addEventListener('input', guardarEquipo);
        }
    });
    
    const evidenciaTexto = document.getElementById('evidenciaTexto');
    if (evidenciaTexto) {
        evidenciaTexto.addEventListener('input', function() {
            guardarEvidencia();
        });
    }
    
    console.log('Portafolio de Evidencias cargado correctamente');
});

// ========== CERRAR MENÚ MÓVIL AL HACER CLICK FUERA ==========
document.addEventListener('click', function(event) {
    const navMobile = document.getElementById('navMobile');
    const menuToggle = document.getElementById('menuToggle');
    
    if (navMobile && menuToggle) {
        if (!navMobile.contains(event.target) && !menuToggle.contains(event.target)) {
            navMobile.classList.remove('active');
        }
    }
});