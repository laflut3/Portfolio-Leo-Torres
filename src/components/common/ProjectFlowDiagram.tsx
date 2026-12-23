type DiagramNode = {
  id: string
  title: string
  detail: string
}

type DiagramGroup = {
  id: string
  title: string
  nodes: readonly DiagramNode[]
}

type DiagramEdge = {
  from: string
  to: string
  label: string
}

export type ProjectDiagram = {
  summary: string
  groups: readonly DiagramGroup[]
  edges: readonly DiagramEdge[]
}

type ProjectFlowDiagramProps = {
  id: string
  title: string
  caption: string
  diagram: ProjectDiagram
}

function wrapLabel(value: string, limit: number) {
  const words = value.split(/\s+/)
  const lines: string[] = []
  let line = ''

  for (const word of words) {
    const next = line ? `${line} ${word}` : word
    if (line && next.length > limit) {
      lines.push(line)
      line = word
    } else {
      line = next
    }
  }

  if (line) lines.push(line)
  return lines
}

export function ProjectFlowDiagram({
  id,
  title,
  caption,
  diagram,
}: ProjectFlowDiagramProps) {
  const graphId = `project-graph-${id}`
  const width = Math.max(1120, diagram.groups.length * 204 + 64)
  const top = 72
  const rowStep = 148
  const nodeHeight = 104
  const maxRows = Math.max(...diagram.groups.map((group) => group.nodes.length))
  const sidePadding = 54
  const nodeWidth = Math.min(
    184,
    (width - sidePadding * 2) / diagram.groups.length - 24,
  )
  const groupStep =
    diagram.groups.length > 1
      ? (width - sidePadding * 2 - nodeWidth) / (diagram.groups.length - 1)
      : 0
  const nodes = diagram.groups.flatMap((group, groupIndex) =>
    group.nodes.map((node, nodeIndex) => ({
      ...node,
      groupIndex,
      nodeIndex,
      x:
        diagram.groups.length > 1
          ? sidePadding + nodeWidth / 2 + groupIndex * groupStep
          : width / 2,
      y: top + nodeIndex * rowStep + nodeHeight / 2,
    })),
  )
  const graphEdges = diagram.edges.flatMap((edge, index) => {
    const from = nodes.find((node) => node.id === edge.from)
    const to = nodes.find((node) => node.id === edge.to)
    if (!from || !to) return []

    const groupDistance = to.groupIndex - from.groupIndex
    const nodeDistance = to.nodeIndex - from.nodeIndex
    const needsOuterRoute =
      Math.abs(groupDistance) > 1 ||
      groupDistance < 0 ||
      (groupDistance === 0 && nodeDistance !== 1)

    return [{ edge, index, from, to, needsOuterRoute }]
  })
  const outerRouteIndexes = new Map(
    graphEdges
      .filter((route) => route.needsOuterRoute)
      .map((route, laneIndex) => [route.index, laneIndex]),
  )
  const height =
    top + Math.max(maxRows, 1) * rowStep + 28 + outerRouteIndexes.size * 28
  const nodesById = new Map(nodes.map((node) => [node.id, node]))
  const portOffset = (
    nodeId: string,
    edgeIndex: number,
    endpoint: 'from' | 'to',
  ) => {
    const connectedEdges = graphEdges.filter(
      (route) => route[endpoint].id === nodeId,
    )
    const position = connectedEdges.findIndex(
      (route) => route.index === edgeIndex,
    )
    if (position < 0) return 0
    const offset = (position - (connectedEdges.length - 1) / 2) * 12
    return Math.max(-36, Math.min(36, offset))
  }
  const titleId = `${graphId}-title`
  const descriptionId = `${graphId}-description`

  return (
    <figure className="project-graph m-0 border-y border-[var(--portfolio-line)] py-6">
      <figcaption className="mb-5 flex flex-wrap items-start justify-between gap-x-6 gap-y-2">
        <div className="max-w-3xl">
          <span className="block text-sm font-semibold text-foreground">
            {title}
          </span>
          <span className="mt-1 block text-sm leading-6 text-[var(--portfolio-text-soft)]">
            {diagram.summary}
          </span>
        </div>
        <span className="pt-0.5 text-xs text-[var(--portfolio-text-soft)]">
          {caption}
        </span>
      </figcaption>

      <div
        aria-label={title}
        className="project-graph__canvas hidden overflow-x-auto xl:block"
        role="region"
        tabIndex={0}
      >
        <svg
          className="project-graph__svg mx-auto block max-w-none overflow-visible"
          height={height}
          viewBox={`0 0 ${width} ${height}`}
          width={width}
          role="img"
          aria-labelledby={`${titleId} ${descriptionId}`}
        >
          <title id={titleId}>{title}</title>
          <desc id={descriptionId}>{diagram.summary}</desc>
          <defs>
            <marker
              id={`${graphId}-arrow`}
              markerWidth="8"
              markerHeight="8"
              refX="6"
              refY="4"
              orient="auto"
              markerUnits="strokeWidth"
            >
              <path d="M 0 0 L 8 4 L 0 8 z" fill="var(--portfolio-accent)" />
            </marker>
          </defs>

          {diagram.groups.map((group, groupIndex) => {
            const x =
              diagram.groups.length > 1
                ? sidePadding + nodeWidth / 2 + groupIndex * groupStep
                : width / 2
            return (
              <text
                key={group.id}
                x={x}
                y="28"
                textAnchor="middle"
                className="project-graph__group"
              >
                {group.title}
              </text>
            )
          })}

          {graphEdges.map(({ edge, index, from, to, needsOuterRoute }) => {
            const sameGroup = from.groupIndex === to.groupIndex
            const direction = Math.sign(to.x - from.x)
            const startOffset = portOffset(from.id, index, 'from')
            const endOffset = portOffset(to.id, index, 'to')
            const laneIndex = outerRouteIndexes.get(index)
            const laneY =
              top + Math.max(maxRows, 1) * rowStep + 14 + (laneIndex ?? 0) * 28
            let path: string
            let badgeX: number
            let badgeY: number

            if (needsOuterRoute) {
              const outerDirection = direction || 1
              const startX = from.x + outerDirection * (nodeWidth / 2 + 5)
              const endX = to.x - outerDirection * (nodeWidth / 2 + 7)
              const startGutter = startX + outerDirection * 9
              const endGutter = endX - outerDirection * 9
              const startY = from.y + startOffset
              const endY = to.y + endOffset
              path = `M ${startX} ${startY} H ${startGutter} V ${laneY} H ${endGutter} V ${endY} H ${endX}`
              badgeX = (startGutter + endGutter) / 2
              badgeY = laneY
            } else if (sameGroup) {
              const startY = from.y + nodeHeight / 2 + 5
              const endY = to.y - nodeHeight / 2 - 7
              path = `M ${from.x} ${startY} V ${endY}`
              badgeX = from.x + nodeWidth / 2 + 10
              badgeY = (startY + endY) / 2
            } else {
              const startX = from.x + direction * (nodeWidth / 2 + 5)
              const endX = to.x - direction * (nodeWidth / 2 + 7)
              const startY = from.y + startOffset
              const endY = to.y + endOffset
              const gutterX = (startX + endX) / 2
              path = `M ${startX} ${startY} H ${gutterX} V ${endY} H ${endX}`
              badgeX = gutterX
              badgeY = startY === endY ? startY - 12 : (startY + endY) / 2
            }

            return (
              <g key={`${edge.from}-${edge.to}-${index}`}>
                <path
                  d={path}
                  fill="none"
                  stroke="var(--portfolio-accent)"
                  strokeOpacity="0.72"
                  strokeWidth="1.5"
                  markerEnd={`url(#${graphId}-arrow)`}
                />
                <circle
                  cx={badgeX}
                  cy={badgeY}
                  r="9"
                  fill="var(--portfolio-panel-strong)"
                  stroke="var(--portfolio-accent)"
                  strokeWidth="1"
                />
                <text
                  x={badgeX}
                  y={badgeY + 3}
                  textAnchor="middle"
                  className="project-graph__edge-number"
                >
                  {index + 1}
                </text>
              </g>
            )
          })}

          {nodes.map((node) => (
            <g key={node.id}>
              <rect
                x={node.x - nodeWidth / 2}
                y={node.y - nodeHeight / 2}
                width={nodeWidth}
                height={nodeHeight}
                rx="3"
                fill="var(--portfolio-panel)"
                stroke="var(--portfolio-line)"
                strokeWidth="1.2"
              />
              <text
                x={node.x}
                y={node.y - 22}
                textAnchor="middle"
                className="project-graph__node-title"
              >
                {wrapLabel(
                  node.title,
                  Math.max(10, Math.floor(nodeWidth / 8)),
                ).map((line, index) => (
                  <tspan
                    key={`${node.id}-title-${index}`}
                    x={node.x}
                    dy={index ? 16 : 0}
                  >
                    {line}
                  </tspan>
                ))}
              </text>
              <text
                x={node.x}
                y={node.y + 13}
                textAnchor="middle"
                className="project-graph__node-detail"
              >
                {wrapLabel(
                  node.detail,
                  Math.max(12, Math.floor(nodeWidth / 7)),
                ).map((line, index) => (
                  <tspan
                    key={`${node.id}-detail-${index}`}
                    x={node.x}
                    dy={index ? 14 : 0}
                  >
                    {line}
                  </tspan>
                ))}
              </text>
            </g>
          ))}
        </svg>
      </div>

      <section
        aria-labelledby={`${graphId}-desktop-relations`}
        className="mt-5 hidden border-t border-[var(--portfolio-line)] pt-4 xl:block"
      >
        <h3
          id={`${graphId}-desktop-relations`}
          className="m-0 text-xs font-semibold tracking-[0.1em] text-[var(--portfolio-accent)] uppercase"
        >
          {caption}
        </h3>
        <ol className="m-0 mt-3 grid list-decimal gap-x-8 gap-y-1 pl-5 text-sm leading-6 text-[var(--portfolio-text-soft)] md:grid-cols-2">
          {diagram.edges.map((edge, index) => {
            const from = nodesById.get(edge.from)
            const to = nodesById.get(edge.to)
            if (!from || !to) return null
            return (
              <li key={`${edge.from}-${edge.to}-${index}`}>
                <span className="mr-2 font-semibold text-[var(--portfolio-accent)]">
                  {index + 1}.
                </span>
                <span className="font-medium text-foreground">
                  {from.title}
                </span>{' '}
                {edge.label}{' '}
                <span className="font-medium text-foreground">{to.title}</span>
              </li>
            )
          })}
        </ol>
      </section>

      <div className="project-graph__mobile grid gap-5 xl:hidden">
        {diagram.groups.map((group) => (
          <section key={group.id} aria-labelledby={`${graphId}-${group.id}`}>
            <h3
              id={`${graphId}-${group.id}`}
              className="m-0 border-b border-[var(--portfolio-line)] pb-2 text-xs font-semibold tracking-[0.1em] text-[var(--portfolio-accent)] uppercase"
            >
              {group.title}
            </h3>
            <ul className="m-0 grid list-none gap-2 p-0 pt-3">
              {group.nodes.map((node) => (
                <li
                  key={node.id}
                  className="border border-[var(--portfolio-line)] bg-[var(--portfolio-panel)] px-3 py-3"
                >
                  <span className="block text-sm font-medium text-foreground">
                    {node.title}
                  </span>
                  <span className="mt-1 block text-xs text-[var(--portfolio-text-soft)]">
                    {node.detail}
                  </span>
                </li>
              ))}
            </ul>
          </section>
        ))}
        <section aria-labelledby={`${graphId}-relations`}>
          <h3
            id={`${graphId}-relations`}
            className="m-0 border-b border-[var(--portfolio-line)] pb-2 text-xs font-semibold tracking-[0.1em] text-[var(--portfolio-accent)] uppercase"
          >
            {caption}
          </h3>
          <ul className="m-0 grid list-none gap-2 p-0 pt-3">
            {diagram.edges.map((edge, index) => {
              const from = nodesById.get(edge.from)
              const to = nodesById.get(edge.to)
              if (!from || !to) return null
              return (
                <li
                  key={`${edge.from}-${edge.to}-${index}`}
                  className="text-sm leading-6 text-[var(--portfolio-text-soft)]"
                >
                  <span className="mr-2 font-semibold text-[var(--portfolio-accent)]">
                    {index + 1}.
                  </span>
                  <span className="font-medium text-foreground">
                    {from.title}
                  </span>{' '}
                  <span>{edge.label}</span>{' '}
                  <span className="font-medium text-foreground">
                    {to.title}
                  </span>
                </li>
              )
            })}
          </ul>
        </section>
      </div>
    </figure>
  )
}
