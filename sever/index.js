const express = require('express');
const app = express();

// 环境变量配置
const QQ_APP_ID = process.env.QQ_APP_ID || "342096044";
const QQ_REDIRECT_URI = process.env.QQ_REDIRECT_URI || "https://alex-png-cyber.github.io/auth/qq";

// 提供 QQ 登录配置
app.get('/auth/config', (req, res) => {
    res.json({ appId: QQ_APP_ID, redirectUri: QQ_REDIRECT_URI });
});

// 处理 QQ 回调
app.get('/auth/qq', (req, res) => {
    res.send("QQ 登录成功！");
});

module.exports = app;
