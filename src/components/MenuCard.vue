<template>
  <ion-card button class="menu-card" :style="{ '--menu-card-color': item.color }">
    <ion-card-header>
      <ion-icon :icon="item.icono" />
      <ion-card-title>{{ item.nombre }}</ion-card-title>
    </ion-card-header>
  </ion-card>
</template>

<script setup lang="ts">
import { IonCard, IonCardHeader, IonCardTitle, IonIcon } from '@ionic/vue';

defineProps<{
  item: {
    nombre: string;
    icono: string;
    ruta: string;
    color: string;
  };
}>();
</script>

<style scoped>
.menu-card {
  margin: 0;
  cursor: pointer;
  text-align: center;
  --menu-card-color: var(--ion-color-primary);
}

ion-icon {
  align-self: center;
  color: var(--menu-card-color);
  font-size: 2rem;
}

ion-card-title {
  color: var(--menu-card-color);
}
</style>
