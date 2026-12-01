<template>
  <ion-page>
    <ion-header :translucent="true">
      <ion-toolbar>
        <ion-title>Estudiantes</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content class="ion-padding">
      <div class="encabezado">
        <div>
          <p class="sobrelinea">GESTIÓN ACADÉMICA</p>
          <h1>Estudiantes</h1>
          <p class="subtitulo">Consulta y administra la lista de estudiantes.</p>
        </div>
        <ion-button class="boton-agregar" @click="abrirNuevo">
          <ion-icon slot="start" :icon="addOutline" />
          Nuevo estudiante
        </ion-button>
      </div>

      <div v-if="estudiantes.length" class="rejilla-estudiantes">
        <button
          v-for="estudiante in estudiantes"
          :key="estudiante.id"
          class="tarjeta-estudiante"
          type="button"
          :aria-label="`Editar a ${estudiante.nombre} ${estudiante.apellido}`"
          @click="abrirEdicion(estudiante)"
        >
          <span class="avatar">{{ iniciales(estudiante) }}</span>
          <span class="datos-estudiante">
            <strong>{{ estudiante.nombre }} {{ estudiante.apellido }}</strong>
            <span>{{ estudiante.curso || 'Curso sin asignar' }}</span>
            <span v-if="estudiante.correo" class="correo">{{ estudiante.correo }}</span>
          </span>
          <ion-icon class="icono-editar" :icon="createOutline" aria-hidden="true" />
        </button>
      </div>

      <div v-else class="estado-vacio">
        <span class="icono-vacio"><ion-icon :icon="schoolOutline" /></span>
        <h2>Aún no hay estudiantes</h2>
        <p>Agrega el primer estudiante para comenzar tu lista.</p>
        <ion-button fill="outline" @click="abrirNuevo">
          <ion-icon slot="start" :icon="addOutline" />
          Agregar estudiante
        </ion-button>
      </div>

      <ion-button class="boton-volver" fill="clear" router-link="/home">
        <ion-icon slot="start" :icon="arrowBackOutline" />
        Volver al inicio
      </ion-button>

      <ion-modal :is-open="modalAbierto" @did-dismiss="cerrarModal">
        <ion-header>
          <ion-toolbar>
            <ion-title>{{ estudianteEditando ? 'Editar estudiante' : 'Nuevo estudiante' }}</ion-title>
            <ion-buttons slot="end">
              <ion-button aria-label="Cerrar" @click="cerrarModal">
                <ion-icon :icon="closeOutline" />
              </ion-button>
            </ion-buttons>
          </ion-toolbar>
        </ion-header>
        <ion-content class="ion-padding">
          <form class="formulario" @submit.prevent="guardarEstudiante">
            <ion-item>
              <ion-input
                v-model="formulario.nombre"
                label="Nombre"
                label-placement="stacked"
                placeholder="Nombre del estudiante"
                autocomplete="given-name"
                required
              />
            </ion-item>
            <ion-item>
              <ion-input
                v-model="formulario.apellido"
                label="Apellido"
                label-placement="stacked"
                placeholder="Apellido del estudiante"
                autocomplete="family-name"
                required
              />
            </ion-item>
            <ion-item>
              <ion-input
                v-model="formulario.curso"
                label="Curso"
                label-placement="stacked"
                placeholder="Ej. 2do A"
              />
            </ion-item>
            <ion-item>
              <ion-input
                v-model="formulario.correo"
                label="Correo (opcional)"
                label-placement="stacked"
                type="email"
                placeholder="estudiante@ejemplo.com"
                autocomplete="email"
              />
            </ion-item>
            <ion-button class="boton-guardar" type="submit" expand="block">
              {{ estudianteEditando ? 'Guardar cambios' : 'Agregar estudiante' }}
            </ion-button>
          </form>
        </ion-content>
      </ion-modal>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
defineOptions({ name: 'EstudiantesPage' });

import { ref, watch } from 'vue';
import {
  IonButton,
  IonButtons,
  IonContent,
  IonHeader,
  IonIcon,
  IonInput,
  IonItem,
  IonModal,
  IonPage,
  IonTitle,
  IonToolbar,
} from '@ionic/vue';
import { addOutline, arrowBackOutline, closeOutline, createOutline, schoolOutline } from 'ionicons/icons';

interface Estudiante {
  id: number;
  nombre: string;
  apellido: string;
  curso: string;
  correo: string;
}

const claveAlmacenamiento = 'estudiantes';
const leerEstudiantes = (): Estudiante[] => {
  try {
    const guardados = localStorage.getItem(claveAlmacenamiento);
    return guardados ? (JSON.parse(guardados) as Estudiante[]) : [];
  } catch {
    return [];
  }
};

const estudiantes = ref<Estudiante[]>(leerEstudiantes());
const modalAbierto = ref(false);
const estudianteEditando = ref<number | null>(null);
const formulario = ref({ nombre: '', apellido: '', curso: '', correo: '' });

watch(
  estudiantes,
  (lista) => localStorage.setItem(claveAlmacenamiento, JSON.stringify(lista)),
  { deep: true },
);

function reiniciarFormulario() {
  formulario.value = { nombre: '', apellido: '', curso: '', correo: '' };
  estudianteEditando.value = null;
}

function abrirNuevo() {
  reiniciarFormulario();
  modalAbierto.value = true;
}

function abrirEdicion(estudiante: Estudiante) {
  estudianteEditando.value = estudiante.id;
  formulario.value = {
    nombre: estudiante.nombre,
    apellido: estudiante.apellido,
    curso: estudiante.curso,
    correo: estudiante.correo,
  };
  modalAbierto.value = true;
}

function cerrarModal() {
  modalAbierto.value = false;
  reiniciarFormulario();
}

function guardarEstudiante() {
  const datos = {
    nombre: formulario.value.nombre.trim(),
    apellido: formulario.value.apellido.trim(),
    curso: formulario.value.curso.trim(),
    correo: formulario.value.correo.trim(),
  };
  if (!datos.nombre || !datos.apellido) return;

  if (estudianteEditando.value !== null) {
    const indice = estudiantes.value.findIndex((estudiante) => estudiante.id === estudianteEditando.value);
    if (indice !== -1) estudiantes.value[indice] = { id: estudianteEditando.value, ...datos };
  } else {
    estudiantes.value.push({ id: Date.now(), ...datos });
  }
  cerrarModal();
}

function iniciales(estudiante: Estudiante) {
  return `${estudiante.nombre.charAt(0)}${estudiante.apellido.charAt(0)}`.toUpperCase();
}
</script>

<style scoped>
.encabezado {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  margin: 0.5rem 0 1.75rem;
}

.sobrelinea {
  margin: 0 0 0.35rem;
  color: #6572d9;
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.12em;
}

h1 {
  margin: 0;
  color: #20243a;
  font-size: clamp(1.8rem, 5vw, 2.35rem);
}

.subtitulo {
  margin: 0.45rem 0 0;
  color: #73798c;
}

.boton-agregar,
.boton-guardar {
  --background: linear-gradient(135deg, #5267e8, #7956d8);
  --background-hover: linear-gradient(135deg, #4559d4, #6844c7);
  --border-radius: 13px;
  --box-shadow: 0 6px 16px rgb(82 103 232 / 22%);
  font-weight: 600;
}

.rejilla-estudiantes {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 270px), 1fr));
  gap: 1rem;
}

.tarjeta-estudiante {
  display: flex;
  width: 100%;
  min-height: 112px;
  align-items: center;
  gap: 0.9rem;
  padding: 1rem;
  border: 1px solid #e9eaf2;
  border-radius: 18px;
  background: #fff;
  color: inherit;
  text-align: left;
  cursor: pointer;
  box-shadow: 0 5px 18px rgb(36 43 86 / 5%);
  transition: transform 160ms ease, box-shadow 160ms ease, border-color 160ms ease;
}

.tarjeta-estudiante:hover,
.tarjeta-estudiante:focus-visible {
  transform: translateY(-2px);
  border-color: #cfd3fa;
  outline: none;
  box-shadow: 0 10px 24px rgb(36 43 86 / 10%);
}

.avatar,
.icono-vacio {
  display: grid;
  flex: 0 0 auto;
  width: 48px;
  height: 48px;
  place-items: center;
  border-radius: 15px;
  background: #eef0ff;
  color: #5868d8;
  font-weight: 700;
}

.datos-estudiante {
  display: grid;
  min-width: 0;
  gap: 0.25rem;
}

.datos-estudiante strong {
  overflow: hidden;
  color: #272b40;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.datos-estudiante span {
  color: #71778a;
  font-size: 0.88rem;
}

.datos-estudiante .correo {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.icono-editar {
  margin-left: auto;
  color: #8087a0;
  font-size: 1.15rem;
}

.estado-vacio {
  display: grid;
  justify-items: center;
  padding: 3rem 1rem;
  border: 1px dashed #dfe1ed;
  border-radius: 20px;
  background: #fafaff;
  text-align: center;
}

.icono-vacio {
  width: 58px;
  height: 58px;
  font-size: 1.6rem;
}

.estado-vacio h2 {
  margin: 1rem 0 0.35rem;
  color: #272b40;
  font-size: 1.15rem;
}

.estado-vacio p {
  margin: 0 0 1rem;
  color: #71778a;
}

.boton-volver {
  margin-top: 1.5rem;
  --color: #626b9b;
}

.formulario {
  display: grid;
  gap: 0.85rem;
  padding-top: 0.5rem;
}

.formulario ion-item {
  --border-radius: 12px;
  --background: #f8f8fc;
  --border-color: #e9eaf2;
}

.boton-guardar {
  min-height: 48px;
  margin-top: 0.75rem;
}

@media (max-width: 560px) {
  .encabezado {
    align-items: flex-start;
    flex-direction: column;
  }

  .boton-agregar {
    width: 100%;
    margin: 0;
  }
}
</style>
