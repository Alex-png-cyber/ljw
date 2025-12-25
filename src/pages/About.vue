<template>
  <Editor v-model="content" api-key="your-api-key" />
</template>

<script>
import Editor from '@tinymce/tinymce-vue'
export default {
  components: { Editor },
  data() {
    return { content: '' }
  }
}
</script>

