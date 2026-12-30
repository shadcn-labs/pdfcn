import { t } from "intlayer";
import type { Dictionary } from "intlayer";

const agentPromptContent = {
  content: {
    copied: t({
      en: "Copied — paste into your agent",
      es: "Copiado: pégalo en tu agente",
      fr: "Copié : collez-le dans votre agent",
      ja: "コピーしました。エージェントに貼り付けてください",
      ko: "복사됨 — 에이전트에 붙여넣으세요",
      pt: "Copiado — cole no seu agente",
      "zh-CN": "已复制，粘贴到你的 Agent 中",
    }),
    copy: t({
      en: "Copy prompt for your agent",
      es: "Copiar prompt para tu agente",
      fr: "Copier le prompt pour votre agent",
      ja: "エージェント用プロンプトをコピー",
      ko: "에이전트용 프롬프트 복사",
      pt: "Copiar prompt para seu agente",
      "zh-CN": "复制 Agent 提示词",
    }),
  },
  key: "agent-prompt",
} satisfies Dictionary;

export default agentPromptContent;
