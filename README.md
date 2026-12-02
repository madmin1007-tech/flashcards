# 单词记忆卡片（Flashcards）

一个 3D 翻转效果的记忆卡片应用，适合背单词、记概念。

## 功能
- 点击卡片（或按空格键）3D 翻面查看释义
- 左右键切换卡片
- 底部进度条显示当前进度
- 词库在 `script.js` 顶部的 `WORDS` 数组中，可自行增删

## 使用
双击 `index.html` 打开即可使用。

## 技术栈
- CSS 3D 变换（perspective / rotateY / backface-visibility）
- 原生 JavaScript（键盘事件 / 状态渲染）
