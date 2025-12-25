<template>
  <div>
    <div v-for="note in notes" :key="note.id">
      <h3>{{ note.title }}</h3>
      <span v-for="tag in note.tags" :key="tag">{{ tag }}</span>
    </div>
  </div>
</template>
