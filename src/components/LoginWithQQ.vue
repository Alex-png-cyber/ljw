<template>
  <button @click="initQQLogin">QQ 登录</button>
</template>

<script>
export default {
  methods: {
    async initQQLogin() {
      const response = await fetch('https://your-vercel-app.vercel.app/auth/config');
      const { appId, redirectUri } = await response.json();
      const script = document.createElement('script');
      script.src = `https://connect.qq.com/qc_jssdk.js?appId=${appId}`;
      script.onload = () => {
        window.QC.Login.showPopup({ appId, redirectUri });
      };
      document.body.appendChild(script);
    }
  }
};
</script>

