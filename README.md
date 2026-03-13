# MBTI 性格测试

一个专业的 MBTI（迈尔斯-布里格斯类型指标）性格测试网页应用，灵感来自 16personalities.com。

🔗 **在线体验**: [https://gb233.github.io/MBTI-test](https://gb233.github.io/MBTI-test)

## 功能特性

- **48道标准题目** - 涵盖 E/I、S/N、T/F、J/P 四个维度，每个维度12道题
- **16种人格类型** - 完整覆盖所有 MBTI 性格类型及详细分析
- **维度分析图表** - 直观展示四个维度的得分情况
- **详细性格报告** - 包括性格概述、核心特质、优势与发展领域、职业建议、人际关系分析、同类型名人
- **响应式设计** - 完美适配桌面端和移动端

## 技术栈

- HTML5
- CSS3 (CSS Variables, Flexbox, Grid, Animations)
- JavaScript (Vanilla JS)

## 设计风格

采用 16personalities 风格的极简设计：
- 专业的青绿色主题 (#4299a6)
- 充足的留白空间
- 平滑的页面过渡动画
- 四色分类系统（分析家/外交家/守护者/探险家）

## 本地运行

```bash
# 方式1: 直接打开 index.html
open index.html

# 方式2: 使用 Python 启动本地服务器
python3 -m http.server 8080
# 然后访问 http://localhost:8080
```

## MBTI 维度说明

| 维度 | 描述 |
|------|------|
| E/I | 外向 (Extraversion) vs 内向 (Introversion) - 精力来源 |
| S/N | 感觉 (Sensing) vs 直觉 (Intuition) - 信息获取 |
| T/F | 思考 (Thinking) vs 情感 (Feeling) - 决策方式 |
| J/P | 判断 (Judging) vs 知觉 (Perceiving) - 生活方式 |

## 16种人格类型

### 分析家 (Analysts) - 紫色
- INTJ 建筑师 | INTP 逻辑学家 | ENTJ 指挥官 | ENTP 辩论家

### 外交家 (Diplomats) - 绿色
- INFJ 提倡者 | INFP 调停者 | ENFJ 主人公 | ENFP 竞选者

### 守护者 (Sentinels) - 蓝色
- ISTJ 物流师 | ISFJ 守卫者 | ESTJ 总经理 | ESFJ 执政官

### 探险家 (Explorers) - 黄色
- ISTP 鉴赏家 | ISFP 探险家 | ESTP 企业家 | ESFP 表演者

## 免责声明

本测试基于 MBTI 理论框架，仅供娱乐和自我探索参考，不作为心理诊断依据。

## License

MIT License
