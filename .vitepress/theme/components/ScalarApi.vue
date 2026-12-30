<script setup>
import { ApiReference } from '@scalar/api-reference'
import '@scalar/api-reference/style.css'
import apiSpec from '../../../public/billmora-api-v1.json'
</script>

<template>
  <div class="scalar-container">
    <ApiReference
      :configuration="{
        content: apiSpec,
        theme: 'default',
        showSidebar: true,
        darkMode: true,
      }"
    />
  </div>
</template>
