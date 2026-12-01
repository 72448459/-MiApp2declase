<template>
  <ion-page>
    <ion-header :translucent="true">
      <ion-toolbar>
        <ion-title>Sistemas</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content class="ion-padding" :fullscreen="true">
      <div class="dashboard">
        <MenuCard
          v-for="item in menuItems"
          :key="item.nombre"
          :item="item"
          @click="abrirPagina(item.ruta)"
        />
      </div>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { IonContent, IonHeader, IonPage, IonTitle, IonToolbar } from '@ionic/vue';
import { useRouter } from 'vue-router';
import MenuCard from '@/components/MenuCard.vue';
import { menuItems } from '@/data/menu';

const router = useRouter();

const abrirPagina = (ruta: string) => {
  // Quita el foco antes de que Ionic oculte esta pagina durante la navegacion.
  if (document.activeElement instanceof HTMLElement) {
    document.activeElement.blur();
  }
  void router.push(ruta);
};
</script>

<style scoped>
.dashboard {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
  gap: 12px;
}
</style>

