<template>
  <div v-if="isLoggedIn">
    <textarea v-model="comment"></textarea>
    <button @click="submitComment">提交评论</button>
  </div>
  <div v-else>
    <button @click="loginWithQQ">登录后评论</button>
  </div>
</template>

<script>
export default {
  data() {
    return { comment: '', isLoggedIn: false }
  },
  methods: {
    submitComment() {
      // 提交评论到后端
    }
  }
}
</script>
