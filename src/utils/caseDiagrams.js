// 代表案例的架構圖（Mermaid）。只在使用者點「看架構圖」時才載入 mermaid 並渲染。
export const caseDiagrams = {
  iotPlatform: `graph TB
    Device[Vehicle / IoT Device] --> Gateway[API Gateway]
    Gateway --> Api[Backend API]
    Api --> StepFn[AWS Step Functions]
    Api --> Redis[Redis]
    StepFn --> Redis
    StepFn --> Postgres[(PostgreSQL)]
    StepFn --> S3[(AWS S3)]
    Ops[Operation Console] --> Gateway
    Ops --> Postgres`,
  memberIdentity: `sequenceDiagram
    participant Brand as Brand App
    participant Gateway as API Gateway
    participant Redis as Redis
    participant Member as Member API
    participant DB as Member DB

    Brand->>Gateway: Access protected page
    Gateway->>Gateway: Validate JWT
    Gateway->>Redis: Check token / session state
    Redis-->>Gateway: Session state
    Gateway->>Member: Request member profile
    Member->>DB: Query member data
    DB-->>Member: Member identity and roles
    Member-->>Gateway: Member response
    Gateway-->>Brand: Authorized response`,
  commerceScale: `graph LR
    Client[Web / App Users] --> CDN[CDN]
    CDN --> Gateway[API Gateway]
    Gateway --> Api[Backend API]
    Api --> Redis[Redis]
    Api --> Primary[(PostgreSQL)]
    Api --> Job[Scheduled Job / Batch]
    Job --> Primary`,
}

let ready = null

async function loadMermaid() {
  if (!ready) {
    ready = import('mermaid').then(async ({ default: mermaid }) => {
      mermaid.initialize({
        startOnLoad: false,
        theme: 'base',
        securityLevel: 'strict',
        deterministicIds: false,
        themeVariables: {
          background: '#0F1412',
          primaryColor: '#131715',
          primaryTextColor: '#F4F5F4',
          primaryBorderColor: '#10B981',
          lineColor: '#D4AF37',
          secondaryColor: '#1A201D',
          tertiaryColor: '#1A201D',
          mainBkg: '#131715',
          nodeBorder: '#10B981',
          textColor: '#F4F5F4',
          clusterBkg: '#131715',
          clusterBorder: 'rgba(16,185,129,0.35)',
          actorBkg: '#131715',
          actorBorder: '#10B981',
          actorTextColor: '#F4F5F4',
          actorLineColor: '#D4AF37',
          signalColor: '#D4AF37',
          signalTextColor: '#F4F5F4',
          fontFamily: 'JetBrains Mono, monospace',
        },
        flowchart: { useMaxWidth: true, htmlLabels: true, curve: 'basis' },
        sequence: {
          diagramMarginX: 30,
          diagramMarginY: 12,
          actorMargin: 44,
          width: 180,
          height: 60,
          boxMargin: 8,
          boxTextMargin: 5,
          noteMargin: 10,
          messageMargin: 28,
          mirrorActors: false,
          useMaxWidth: true,
        },
      })
      try {
        // 先載入等寬字體，避免節點依 fallback 字體量測後被裁切
        await document.fonts.load('400 16px "JetBrains Mono"')
      } catch {
        // 字體載入失敗不阻擋渲染
      }
      return mermaid
    })
  }
  return ready
}

let counter = 0

/** 回傳指定案例架構圖的 SVG 字串 */
export async function renderDiagram(key) {
  const mermaid = await loadMermaid()
  counter += 1
  const { svg } = await mermaid.render(`case-diagram-${key}-${counter}`, caseDiagrams[key])
  return svg
}
